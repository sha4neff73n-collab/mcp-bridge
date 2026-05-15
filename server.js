const express = require('express');
const fetch = require('node-fetch');
const app = express();
app.use(express.json());

const BITRIX_WEBHOOK = process.env.BITRIX_WEBHOOK;

app.post('/lead', async (req, res) => {
  const { name, phone, email, comment } = req.body;
  const response = await fetch(`${BITRIX_WEBHOOK}crm.lead.add.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fields: {
        TITLE: `Лид от AI: ${name}`,
        NAME: name,
        PHONE: [{ VALUE: phone, VALUE_TYPE: 'WORK' }],
        EMAIL: [{ VALUE: email, VALUE_TYPE: 'WORK' }],
        COMMENTS: comment,
        SOURCE_ID: 'WEB',
      }
    })
  });
  const data = await response.json();
  res.json({ ok: true, bitrix: data });
});

app.listen(process.env.PORT || 3000);
