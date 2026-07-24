const { ShippingDock } = require('../models');

// GET all shipping docks
exports.getAll = async (req, res) => {
  try {
    const docks = await ShippingDock.findAll();
    res.json(docks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET one shipping dock
exports.getOne = async (req, res) => {
  try {
    const dock = await ShippingDock.findByPk(req.params.id);
    if (!dock) return res.status(404).json({ message: 'Not found' });
    res.json(dock);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// CREATE one shipping dock
exports.create = async (req, res) => {
  try {
    const dock = await ShippingDock.create(req.body);
    res.status(201).json(dock);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE one shipping dock
exports.update = async (req, res) => {
  try {
    const dock = await ShippingDock.findByPk(req.params.id);
    if (!dock) return res.status(404).json({ message: 'Not found' });
    await dock.update(req.body);
    res.json(dock);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE one shipping dock
exports.delete = async (req, res) => {
  try {
    const dock = await ShippingDock.findByPk(req.params.id);
    if (!dock) return res.status(404).json({ message: 'Not found' });
    await dock.destroy();
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};