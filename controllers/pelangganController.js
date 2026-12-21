
const Pelanggan = require('../models/pelangganModel');
const PesananGalon = require('../models/pesananGalonModel');
const { errorHttp } = require('../middlewares/errorHandler');

// Tambah pelanggan dengan ID otomatis
exports.create = async (req, res) => {
  try {
    const pelangganTerakhir = await Pelanggan.findOne()
      .sort({ idPelanggan: -1 });

    let nomorBerikutnya = 1;

    if (pelangganTerakhir) {
      nomorBerikutnya =
        parseInt(pelangganTerakhir.idPelanggan.replace('PLG', ''), 10) + 1;
    }

    const idPelanggan =
      `PLG${String(nomorBerikutnya).padStart(3, '0')}`;

    const pelanggan = await Pelanggan.create({
      idPelanggan,
      nama: req.body.nama,
      noHp: req.body.noHp,
      alamat: req.body.alamat,
      noRumah: req.body.noRumah,
    });

    res.status(201).json(pelanggan);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Tampilkan semua pelanggan
exports.getAll = async (req, res) => {
  const data = await Pelanggan.find().sort({ idPelanggan: 1 });

  res.json({
    total: data.length,
    data
  });
};

// Tampilkan satu pelanggan
exports.getById = async (req, res) => {
  const data = await Pelanggan.findById(req.params.id);

  if (!data) {
    throw errorHttp(404, 'Pelanggan tidak ditemukan');
  }

  res.json(data);
};

// Edit pelanggan
exports.update = async (req, res) => {
  const data = await Pelanggan.findByIdAndUpdate(
    req.params.id,
    {
      nama: req.body.nama,
      noHp: req.body.noHp,
      alamat: req.body.alamat,
      noRumah: req.body.noRumah,
    },
    {
      returnDocument: 'after',
      runValidators: true
    }
  );

  if (!data) {
    throw errorHttp(404, 'Pelanggan tidak ditemukan');
  }

  res.json(data);
};

// Hapus pelanggan
exports.remove = async (req, res) => {
  const pesanan = await PesananGalon.findOne({
    pelangganId: req.params.id
  });

  if (pesanan) {
    throw errorHttp(
      400,
      'Pelanggan tidak bisa dihapus karena masih memiliki pesanan'
    );
  }

  const data = await Pelanggan.findByIdAndDelete(req.params.id);

  if (!data) {
    throw errorHttp(404, 'Pelanggan tidak ditemukan');
  }

  res.status(204).send();
};
