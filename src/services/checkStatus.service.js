const { runPython } = require('../utils/python-runner');


exports.runScript = async (params) => {
  const result = await runPython('../../../pt-core-py/init/scripts/checkStatus.py', [params.algo]);
  return result;
};