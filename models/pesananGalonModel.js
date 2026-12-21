
const mongoose = require('mongoose');

const pesananGalonSchema = new mongoose.Schema({
  noPesanan: {
    type: String,
    required: [true, 'nomor pesanan wajib diisi'],
    unique: true,
    trim: true,
  },

  pelangganId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Pelanggan',
    required: [true, 'pelanggan wajib dipilih'],
  },

  jumlahGalon: {
    type: Number,
    required: [true, 'jumlah galon wajib diisi'],
    min: [1, 'jumlah galon minimal 1'],
  },

  depotId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Depot',
    required: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('PesananGalon', pesananGalonSchema);
