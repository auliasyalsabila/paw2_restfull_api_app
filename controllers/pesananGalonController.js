
const PesananGalon = require('../models/pesananGalonModel');
const Pelanggan = require('../models/pelangganModel');
const Depot = require('../models/depotModel');
const { errorHttp } = require('../middlewares/errorHandler');

const LIMIT_DEFAULT = 10;
const LIMIT_MAKS = 50;

const FIELD_SORT = [
  'noPesanan',
  'jumlahGalon',
  'createdAt'
];

const FIELD_BOLEH_DIPILIH = [
  'noPesanan',
  'pelangganId',
  'jumlahGalon',
  'depotId',
  'createdAt'
];

function angkaAman(nilai, bawaan, min, maks) {
  const n = parseInt(nilai, 10);
  if (Number.isNaN(n)) return bawaan;
  return Math.min(Math.max(n, min), maks);
}

// Membuat nomor pesanan otomatis
const buatNomorPesanan = async () => {
  const semuaPesanan = await PesananGalon.find()
    .select('noPesanan');

  let nomorTerbesar = 0;

  semuaPesanan.forEach((item) => {
    const nomor = parseInt(
      item.noPesanan.replace('PG', ''),
      10
    );

    if (!Number.isNaN(nomor) && nomor > nomorTerbesar) {
      nomorTerbesar = nomor;
    }
  });

  return `PG${String(nomorTerbesar + 1).padStart(3, '0')}`;
};

// Tambah pesanan
exports.create = async (req, res) => {
  try {
    const pelanggan = await Pelanggan.findById(req.body.pelangganId);

    if (!pelanggan) {
      return res.status(404).json({
        message: 'Pelanggan tidak ditemukan'
      });
    }

    const noPesanan = await buatNomorPesanan();

    const pesananGalon = await PesananGalon.create({
      noPesanan,
      pelangganId: req.body.pelangganId,
      jumlahGalon: req.body.jumlahGalon,
      depotId: req.body.depotId
    });

    const data = await PesananGalon.findById(pesananGalon._id)
      .populate('pelangganId')
      .populate('depotId', 'kode nama');

    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Tampilkan semua pesanan
exports.getAll = async (req, res) => {
  const filter = {};

  if (req.query.depot) {
    const depot = await Depot.findOne({
      kode: String(req.query.depot).toUpperCase()
    });

    filter.depotId = depot ? depot._id : { $in: [] };
  }

  const page = angkaAman(
    req.query.page,
    1,
    1,
    Number.MAX_SAFE_INTEGER
  );

  const limit = angkaAman(
    req.query.limit,
    LIMIT_DEFAULT,
    1,
    LIMIT_MAKS
  );

  const sortParam = String(req.query.sort || '-createdAt');
  const arah = sortParam.startsWith('-') ? -1 : 1;
  const sortField = sortParam.replace(/^-/, '');

  if (!FIELD_SORT.includes(sortField)) {
    throw errorHttp(
      400,
      `sort hanya boleh: ${FIELD_SORT.join(', ')}`
    );
  }

  let select = '';

  if (req.query.fields) {
    const fields = String(req.query.fields)
      .split(',')
      .map(f => f.trim());

    if (!fields.every(f => FIELD_BOLEH_DIPILIH.includes(f))) {
      throw errorHttp(
        400,
        `fields hanya boleh: ${FIELD_BOLEH_DIPILIH.join(', ')}`
      );
    }

    select = fields.join(' ');
  }

  const query = PesananGalon.find(filter)
    .select(select)
    .sort({ [sortField]: arah, _id: 1 })
    .skip((page - 1) * limit)
    .limit(limit);

  if (!select || select.split(' ').includes('pelangganId')) {
    query.populate('pelangganId');
  }

  if (!select || select.split(' ').includes('depotId')) {
    query.populate('depotId', 'kode nama');
  }

  const [data, total] = await Promise.all([
    query,
    PesananGalon.countDocuments(filter)
  ]);

  res.json({
    data,
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit)
  });
};

// Tampilkan satu pesanan
exports.getById = async (req, res) => {
  const data = await PesananGalon.findById(req.params.id)
    .populate('pelangganId')
    .populate('depotId', 'kode nama');

  if (!data) {
    throw errorHttp(404, 'Data tidak ditemukan');
  }

  res.json(data);
};

// Edit pesanan
exports.update = async (req, res) => {
  try {
    if (req.body.pelangganId) {
      const pelanggan = await Pelanggan.findById(req.body.pelangganId);

      if (!pelanggan) {
        return res.status(404).json({
          message: 'Pelanggan tidak ditemukan'
        });
      }
    }

    const data = await PesananGalon.findByIdAndUpdate(
      req.params.id,
      {
        pelangganId: req.body.pelangganId,
        jumlahGalon: req.body.jumlahGalon,
        depotId: req.body.depotId
      },
      {
        returnDocument: 'after',
        runValidators: true
      }
    )
      .populate('pelangganId')
      .populate('depotId', 'kode nama');

    if (!data) {
      throw errorHttp(404, 'Data tidak ditemukan');
    }

    res.json(data);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Hapus pesanan
exports.remove = async (req, res) => {
  const data = await PesananGalon.findByIdAndDelete(req.params.id);

  if (!data) {
    throw errorHttp(404, 'Data tidak ditemukan');
  }

  res.status(204).send();
};
