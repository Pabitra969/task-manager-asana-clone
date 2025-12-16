const { listStatuses } = require('../models/statusModel');

async function getStatusHandler(req, res) {
  try {
    const status = await listStatuses(); 
    res.json(status);
    } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error from getStatusHandler' });
  }
}

module.exports = { getStatusHandler };