const express = require('express');
const path = require('path');
const app = express();
const { default: makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');
const pino = require('pino');

app.use(express.static(path.join(__dirname)));

app.get('/pair', async (req, res) => {
  try{
    let number = req.query.number;
    if(!number) return res.json({ error:'No number' });
    let { state, saveCreds } = await useMultiFileAuthState('./tmp-'+number+'-'+Date.now());
    let sock = makeWASocket({ logger: pino({level:'silent'}), auth: state, browser: ["TARICK MD","Chrome","1.0"] });
    sock.ev.on('creds.update', saveCreds);
    let code = await sock.requestPairingCode(number);
    res.json({ code });
  }catch(e){ res.json({ error: e.message }); }
});

app.listen(3000, ()=> console.log('TARICK MD Running'));
