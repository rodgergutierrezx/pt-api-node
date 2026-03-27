// healthCheck.controller.js
const { getVMStatus } = require("../services/healthCheck.service");

async function checkVM(req, res) {
  try {
    const result = await getVMStatus(req.query);
    res.json({
      ok: true,
      data: result
    });
  } catch (err) {
    res.status(500).json({
      ok: false,
      error: err.message
    });
  }
}

module.exports = {
  checkVM
};
