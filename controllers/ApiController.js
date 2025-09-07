import { Sequelize } from 'sequelize';
import axios from 'axios';
import Users from "../models/UserModel.js";
import History from "../models/HistoryModel.js";
import dotenv from 'dotenv';
dotenv.config();

export const click = async (req, res) => {
  try {
    const { name, text, category } = req.body;

    // Cari user berdasarkan name
    const user = await Users.findOne({ where: { name } });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Kurangi click jika > 0
    await Users.update(
      { click: Sequelize.literal(`CASE WHEN click > 0 THEN click - 1 ELSE 0 END`) },
      { where: { id: user.id } }
    );

    // Ambil nilai click terbaru
    const refreshedUser = await Users.findByPk(user.id);
    const newClickValue = refreshedUser.click;

    // Kirim permintaan ke API eksternal (ChatGPT via RapidAPI)
    const response = await axios.post(
      'https://chatgpt-42.p.rapidapi.com/chat',
      {
        messages: [
          {
            role: 'user',
            content: text
          }
        ],
        model: 'gpt-4o-mini'
      },
      {
        headers: {
          'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
          'X-RapidAPI-Host': 'chatgpt-42.p.rapidapi.com',
          'Content-Type': 'application/json'
        }
      }
    );

    // Ambil hanya isi balasan AI
    const resultFromAPI = response.data;
    const messageContent = resultFromAPI?.choices?.[0]?.message?.content || "-";

    // Cek apakah history dengan user_id & category sudah ada
    const existingHistory = await History.findOne({
      where: {
        user_id: user.id,
        category: category || "uncategorized"
      }
    });

    if (existingHistory) {
      // Update text di record yang ada
      await existingHistory.update({
        text: text,
        result: messageContent
      });
    } else {
      // Buat record baru
      await History.create({
        user_id: user.id,
        text: text,
        category: category || "uncategorized",
        result: messageContent
      });
    }

    // Kirim response ke client
    res.json({
      success: true,
      message: "Click berhasil diproses",
      click: newClickValue,
      result: messageContent
    });

  } catch (error) {
    console.error("Terjadi kesalahan saat memproses click:", error?.response?.data || error.message);
    res.status(500).json({ success: false, message: "Terjadi kesalahan saat memproses click." });
  }
};

// Get all history by user_id
export const getAllHistoryByUser = async (req, res) => {
  const userId = req.params.userId;

  try {
    const histories = await History.findAll({
      where: { user_id: userId },
      order: [['createdAt', 'DESC']], // urut terbaru dulu
    });

    res.json({ success: true, data: histories });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Gagal mengambil data history" });
  }
};

// Get history by user_id and category
export const getHistoryByUserAndCategory = async (req, res) => {
  const { userId, category } = req.params;

  try {
    const history = await History.findOne({
      where: {
        user_id: userId,
        category,
      }
    });

    if (!history) {
      return res.status(404).json({ success: false, message: "History tidak ditemukan" });
    }

    res.json({ success: true, data: history });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Gagal mengambil data history" });
  }
};

export const deleteHistory = async (req, res) => {
  const { userId, category } = req.params;

  try {
    const deletedCount = await History.destroy({
      where: {
        user_id: userId,
        category,
      },
    });

    if (deletedCount === 0) {
      return res.status(404).json({ msg: "History tidak ditemukan untuk dihapus" });
    }

    res.json({ msg: "History berhasil dihapus", deletedCount });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal Server Error" });
  }
};