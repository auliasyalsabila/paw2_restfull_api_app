
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'username wajib diisi'],
    unique: true,
    trim: true,
    lowercase: true,
    minlength: [3, 'username minimal 3 karakter'],
  },

  password: {
    type: String,
    required: true,
    select: false,
  },

  role: {
    type: String,
    enum: {
      values: ['user', 'admin'],
      message: "role hanya boleh 'user' atau 'admin'"
    },
    default: 'user',
  },

  // Menghubungkan akun dengan data pelanggan
  pelangganId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Pelanggan',
    default: null,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('User', userSchema);
