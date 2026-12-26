
const Depot = require('../models/depotModel');
const PesananGalon = require('../models/pesananGalonModel');
const { errorHttp } = require('../middlewares/errorHandler');

// Menambahkan depot dengan kode otomatis
exports.create = async (req, res) => {
  try {
    const { nama, alamat } = req.body;

    if (!nama || !alamat) {
      throw errorHttp(400, 'Nama dan alamat depot wajib diisi');
    }

    const daftarDepot = await Depot.find({
      kode: /^DPT\d+$/
    }).select('kode');

    const nomorTerbesar = daftarDepot.reduce((terbesar, depot) => {
      const nomor = parseInt(depot.kode.replace('DPT', ''), 10);
      return Math.max(terbesar, nomor);
    }, 0);

    const kodeBaru = `DPT${String(nomorTerbesar + 1).padStart(3, '0')}`;

    const depot = await Depot.create({
      kode: kodeBaru,
      nama,
      alamat
    });

    res.status(201).json(depot);
  } catch (err) {
    res.status(err.status || 400).json({
      message: err.message
    });
  }
};

// Menampilkan semua depot
exports.getAll = async (req, res) => {
  const data = await Depot.find();
  res.json(data);
};

// Menampilkan depot berdasarkan ID
exports.getById = async (req, res) => {
  const data = await Depot.findById(req.params.id);

  if (!data) {
    throw errorHttp(404, 'Data depot tidak ditemukan');
  }

  res.json(data);
};

// Mengedit depot
exports.update = async (req, res) => {
  const { nama, alamat } = req.body;

  const data = await Depot.findByIdAndUpdate(
    req.params.id,
    { nama, alamat },
    { returnDocument: 'after', runValidators: true }
  );

  if (!data) {
    throw errorHttp(404, 'Data depot tidak ditemukan');
  }

  res.json(data);
};

// Menghapus depot
exports.remove = async (req, res) => {
  const data = await Depot.findById(req.params.id);

  if (!data) {
    throw errorHttp(404, 'Data depot tidak ditemukan');
  }

  // Periksa apakah depot masih digunakan dalam pesanan
  const pesanan = await PesananGalon.exists({
    depotId: req.params.id
  });

  if (pesanan) {
    throw errorHttp(
      409,
      'Depot tidak dapat dihapus karena masih digunakan dalam pesanan.'
    );
  }

  await Depot.findByIdAndDelete(req.params.id);

  res.status(204).send();
};
