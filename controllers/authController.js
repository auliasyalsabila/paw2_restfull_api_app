
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const Pelanggan = require('../models/pelangganModel');
const { errorHttp } = require('../middlewares/errorHandler');

const SALT_ROUNDS = 10;
const PASSWORD_MIN = 8;
const PASSWORD_MAKS_BYTE = 72;

exports.register = async (req, res) => {
  const { username, password, nama, noHp, alamat, noRumah } = req.body;

  if (!username || typeof username !== 'string' || username.trim().length < 3) {
    throw errorHttp(400, 'Username minimal 3 karakter');
  }

  if (typeof password !== 'string' || password.length < PASSWORD_MIN) {
    throw errorHttp(400, `Password minimal ${PASSWORD_MIN} karakter`);
  }

  if (Buffer.byteLength(password) > PASSWORD_MAKS_BYTE) {
    throw errorHttp(400, `Password maksimal ${PASSWORD_MAKS_BYTE} byte`);
  }

  if (!nama || !noHp || !alamat || !noRumah) {
    throw errorHttp(400, 'Semua data pelanggan wajib diisi');
  }

  const usernameBersih = username.trim().toLowerCase();

  const usernameAda = await User.findOne({
    username: usernameBersih
  });

  if (usernameAda) {
    throw errorHttp(400, 'Username sudah digunakan');
  }

  const pelangganTerakhir = await Pelanggan.findOne()
    .sort({ idPelanggan: -1 });

  let nomorBerikutnya = 1;

  if (pelangganTerakhir) {
    nomorBerikutnya =
      parseInt(pelangganTerakhir.idPelanggan.replace('PLG', ''), 10) + 1;
  }

  const idPelanggan =
    `PLG${String(nomorBerikutnya).padStart(3, '0')}`;

  const hashed = await bcrypt.hash(password, SALT_ROUNDS);

  // Buat data pelanggan terlebih dahulu
  const pelanggan = await Pelanggan.create({
    idPelanggan,
    nama,
    noHp,
    alamat,
    noRumah
  });

  try {
    // Buat akun dan hubungkan dengan pelanggan
    const user = await User.create({
      username: usernameBersih,
      password: hashed,
      role: 'user',
      pelangganId: pelanggan._id
    });

    res.status(201).json({
      message: 'Registrasi berhasil',
      idPelanggan: pelanggan.idPelanggan,
      username: user.username,
      role: user.role
    });
  } catch (err) {
    // Jika pembuatan akun gagal, hapus pelanggan yang baru dibuat
    await Pelanggan.findByIdAndDelete(pelanggan._id);
    throw err;
  }
};

exports.login = async (req, res) => {
  const { username, password } = req.body;

  if (typeof username !== 'string' || typeof password !== 'string') {
    throw errorHttp(400, 'Username dan password wajib diisi');
  }

  const user = await User.findOne({
    username: username.trim().toLowerCase()
  }).select('+password');

  const cocok = user
    ? await bcrypt.compare(password, user.password)
    : false;

  if (!cocok) {
    throw errorHttp(401, 'Username atau password salah');
  }

  const token = jwt.sign(
    {
      id: user._id,
      username: user.username,
      role: user.role
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '1h'
    }
  );

  res.json({ token });
};

exports.me = (req, res) => {
  res.json({
    id: req.user.id,
    username: req.user.username,
    role: req.user.role,
    berlakuSampai: new Date(req.user.exp * 1000)
  });
};
