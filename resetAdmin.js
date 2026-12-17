
require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const readline = require('readline');

const User = require('./models/userModel');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('Masukkan password baru untuk staf1: ', async (password) => {
  try {
    if (password.length < 8) {
      throw new Error('Password minimal 8 karakter.');
    }

    await mongoose.connect(process.env.DB_URI);

    const hashed = await bcrypt.hash(password, 10);

    const result = await User.updateOne(
      { username: 'staf1' },
      { $set: { password: hashed, role: 'admin' } }
    );

    if (result.matchedCount === 0) {
      throw new Error('Akun staf1 tidak ditemukan.');
    }

    console.log('Password staf1 berhasil direset.');
  } catch (error) {
    console.log('Gagal:', error.message);
  } finally {
    await mongoose.disconnect();
    rl.close();
  }
});
