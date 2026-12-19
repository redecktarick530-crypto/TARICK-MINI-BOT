const express = require('express');
const { default: makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');
const pino = require('pino');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get('/', (req, res) => {
  res.send(`<html><head><title>TARICK MD PAIRING</title><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{background:#0f0f0f;color:white;text-align:center;font-family:sans-serif;padding:20px}input{padding:15px;width:80%;border-radius:10px;border:none;font-size:18px;text-align:center}button{padding:15px 30px;background:#25D366;border:none;border-radius:10px;font-size:18px;font-weight:bold;margin-top:15px}h1{color:#25D366}.box{background:#1a1a1a;padding:20px;border-radius:15px}</style></head><body><h1>🔥 TARICK MD 🔥</h1><p>Pairing Code Generator</p><div class="box"><form action="/code" method="POST"><p>Andika Namba Yako (bila +)</p><input name="number" placeholder="255625648456" required><br><button type="submit">GET PAIRING CODE</button></form></div><p style="color:#888">Powered by TARICK MD</p></body></html>`);
});
app.post('/code', async (req, res) => {
  let num = req.body.number.replace(/[^0-9]/g, '');
  try {
    const { state, saveCreds } = await useMultiFileAuthState('session_' + num);
    const sock = makeWASocket({ auth: state, logger: pino({ level: 'silent' }) });
    sock.ev.on('creds.update', saveCreds);
    if (!sock.authState.creds.registered) {
      const code = await sock.requestPairingCode(num);
      res.send(`<html><body style="background:#0f0f0f;color:white;text-align:center;font-family:sans-serif;padding:30px"><h1 style="color:#25D366">CODE YAKO HII HAPA</h1><h1 style="font-size:50px;letter-spacing:5px">${code}</h1><p>Andika hii kwenye WhatsApp > Linked Devices</p><p>Namba: ${num}</p><a href="/" style="color:#25D366">Rudi Nyuma</a></body></html>`);
    } else { res.send('Namba hii tayari imeunganishwa!'); }
  } catch(e) { res.send('Tatizo: ' + e.message); }
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Online port ' + PORT));
