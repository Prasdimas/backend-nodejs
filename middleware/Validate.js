export const validateRegister = (req, res, next) => {
  const { name, email, password, confPassword, whatsapp } = req.body;

  if (!name || name.trim() === '') {
    return res.status(400).json({ msg: 'Name tidak boleh kosong' });
  }

  if (!email || email.trim() === '') {
    return res.status(400).json({ msg: 'Email tidak boleh kosong' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ msg: 'Format email tidak valid' });
  }

  if (!password || password.length < 6) {
    return res.status(400).json({ msg: 'Password minimal 6 karakter' });
  }

  if (password !== confPassword) {
    return res.status(400).json({ msg: 'Password dan konfirmasi password tidak cocok' });
  }

  if (!whatsapp || whatsapp.trim() === '') {
    return res.status(400).json({ msg: 'Nomor WhatsApp tidak boleh kosong' });
  }

  next();
};

export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || email.trim() === '') {
    return res.status(400).json({ msg: 'Email tidak boleh kosong' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ msg: 'Format email tidak valid' });
  }

  if (!password || password.length < 6) {
    return res.status(400).json({ msg: 'Password minimal 6 karakter' });
  }

  next();
};

export const validateClick = (req, res, next) => {
  const { name, text, category } = req.body;

  if (!name || name.trim() === '') {
    return res.status(400).json({ msg: 'Name tidak boleh kosong' });
  }

  if (!text || text.trim() === '') {
    return res.status(400).json({ msg: 'Text tidak boleh kosong' });
  }

  if (!category || category.trim() === '') {
    return res.status(400).json({ msg: 'Category tidak boleh kosong' });
  }

  next();
};
