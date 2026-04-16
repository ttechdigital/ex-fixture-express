const express = require('express');
const app = express();
const port = process.env.PORT || 8080;

app.get('/', (_req, res) => res.json({ service: 'ex-fixture-express', ok: true }));
app.get('/health', (_req, res) => res.status(200).send('healthy'));

app.listen(port, () => console.log(`Listening on ${port}`));
