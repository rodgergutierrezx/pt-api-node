const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

function runPython(scriptRelativePath, payload = {}) {
  const scriptPath = path.resolve(__dirname, scriptRelativePath);
  const pythonPath = path.resolve(__dirname, '../../../pt-core-py/.venv/bin/python3');

  if (!fs.existsSync(pythonPath)) {
    throw new Error(`Python no encontrado en: ${pythonPath}`);
  }

  if (!fs.existsSync(scriptPath)) {
    throw new Error(`Script no encontrado en: ${scriptPath}`);
  }

  return new Promise((resolve, reject) => {
    const pyProcess = spawn(pythonPath, [scriptPath], {
      stdio: ['pipe', 'pipe', 'pipe']
    });

    let stdout = '';
    let stderr = '';

    pyProcess.stdout.on('data', (data) => {
      stdout += data.toString();
    });

    pyProcess.stderr.on('data', (data) => {
      stderr += data.toString();
    });

    pyProcess.on('close', (code) => {
      if (code === 0) {
        resolve(stdout.trim());
      } else {
        reject(new Error(`Python exited with code ${code}: ${stderr}`));
      }
    });

    pyProcess.on('error', (err) => {
      reject(new Error(`Error ejecutando Python: ${err.message}`));
    });

    try {
      pyProcess.stdin.write(JSON.stringify(payload));
      pyProcess.stdin.end();
    } catch (err) {
      reject(new Error(`Error enviando JSON a Python: ${err.message}`));
    }
  });
}

module.exports = { runPython };