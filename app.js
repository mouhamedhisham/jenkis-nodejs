const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Hello from Node.js multistage!'));

app.listen(3000, '0.0.0.0', () => console.log('Listening on 3000'));