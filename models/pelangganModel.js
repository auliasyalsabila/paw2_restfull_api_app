
const mongoose = require('mongoose');

const pelangganSchema = new mongoose.Schema({
  idPelanggan: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },

  nama: {
    type: String,
    required: [true, 'nama pelanggan wajib diisi'],
    trim: true,
  },

  noHp: {
    type: String,
    required: [true, 'nomor HP wajib diisi'],
    trim: true,
  },

  alamat: {
    type: String,
    required: [true, 'alamat wajib diisi'],
    trim: true,
  },

  noRumah: {
    type: String,
    required: [true, 'nomor rumah wajib diisi'],
    trim: true,
  },
});

module.exports = mongoose.model('Pelanggan', pelangganSchema);
