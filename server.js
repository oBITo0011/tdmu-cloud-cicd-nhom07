const express = require('express');
const app = express();
const VERSION = 'ERROR-3.0';

app.get('/', (req, res) => {
   res.send(`<body style="background:#cdeffd"><h1>TDMU CI/CD Demo - Nhom 07</h1><p>Phien ban hien tai: <b>${VERSION}</b></p></body>`);
});
app.get('/health', (req, res) => res.status(200).json({ status: 'ok', version: VERSION }));

if (require.main === module) {
  app.listen(5050, () => console.log('Listening on 5050'));
}
module.exports = { VERSION };