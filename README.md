# Backend API with Node.js, JWT Authentication, MySQL, and ChatGPT

## Deskripsi

Proyek ini adalah implementasi **Backend API** yang menggunakan **Node.js**, **JWT (JSON Web Token)** untuk autentikasi, **API ChatGPT** melalui **RapidAPI** untuk interaksi chatbot, dan **MySQL** sebagai database untuk menyimpan data percakapan. Dengan API ini, pengguna dapat berkomunikasi dengan ChatGPT, mendapatkan respons berbasis AI, dan menyimpan percakapan mereka ke dalam database MySQL.

Fitur utama dari API ini meliputi:
- **Autentikasi Pengguna** menggunakan JWT untuk mengakses endpoint yang dilindungi.
- **Interaksi dengan ChatGPT** melalui API RapidAPI.
- **Penyimpanan Riwayat Percakapan** pengguna ke dalam **MySQL**.
- Endpoint untuk mengambil riwayat percakapan pengguna yang tersimpan.

## Teknologi yang Digunakan

- **Node.js**: JavaScript runtime untuk backend.
- **Express.js**: Framework web untuk membangun API.
- **JWT (JSON Web Token)**: Untuk autentikasi dan otorisasi pengguna.
- **MySQL**: Database relasional untuk menyimpan data pengguna dan percakapan.
- **RapidAPI**: Menyediakan API ChatGPT yang digunakan untuk interaksi percakapan berbasis AI.
- **Axios**: Library untuk mengakses API eksternal seperti RapidAPI.

## Prasyarat

Sebelum memulai, pastikan Anda sudah menginstal hal-hal berikut:

- **Node.js** (versi 14 atau lebih tinggi).
- **MySQL** (dengan database yang sudah dibuat).
- **API Key RapidAPI**: Anda harus mendapatkan API Key dari RapidAPI untuk menggunakan layanan ChatGPT.
- **Postman atau alat lain** untuk menguji API jika diperlukan.

