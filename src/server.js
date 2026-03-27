require('dotenv').config();

//const port = process.env.PORT;
const port = process.env.PORT || 8081;
const app = require('./app');

app.listen(port,'0.0.0.0', () => {
  console.log('Servidor corriendo en el puerto',port);
});