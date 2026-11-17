const Depot = require('../models/depotModel');
const { errorHttp } = require('../middlewares/errorHandler');

exports.create = async (req, res) => {
  try {
    const depot = await Depot.create(req.body);
    res.status(201).json(depot);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getAll = async (req, res) => {
  res.json(await Depot.find());
};

exports.getById = async (req, res) => {
  const data = await Depot.findById(req.params.id);

  if (!data) throw errorHttp(404, 'Data depot tidak ditemukan');

  res.json(data);
};

exports.update = async (req, res) => {
  const data = await Depot.findByIdAndUpdate(
    req.params.id,
    req.body,
    { returnDocument: 'after', runValidators: true }
  );

  if (!data) throw errorHttp(404, 'Data depot tidak ditemukan');

  res.json(data);
};

exports.remove = async (req, res) => {
  const data = await Depot.findByIdAndDelete(req.params.id);

  if (!data) throw errorHttp(404, 'Data depot tidak ditemukan');

  res.status(204).send();
};
