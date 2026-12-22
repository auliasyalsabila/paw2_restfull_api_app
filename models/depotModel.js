
const mongoose = require('mongoose');

const depotSchema = new mongoose.Schema({
  kode: {
    type: String,
    required: [true, 'kode wajib diisi'],
    unique: true,
    trim: true,
    uppercase: true
  },
  nama: {
    type: String,
    required: [true, 'nama wajib diisi'],
    trim: true
  },
  alamat: {
    type: String,
    required: [true, 'alamat wajib diisi'],
    trim: true
  }
});

module.exports = mongoose.model('Depot', depotSchema);
