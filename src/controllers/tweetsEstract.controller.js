const service = require('../services/tweetsEstract.service');

exports.run = async (req, res) => {
  try {
    let resultado = await service.runScript(req.body);
    resultado = JSON.parse(resultado);

    res.json({
      success: true,
      data: resultado
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};