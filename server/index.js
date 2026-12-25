const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
app.use(express.json());

const dataDir = path.join(__dirname, 'data');
fs.mkdirSync(dataDir, { recursive: true });
const file = (name) => path.join(dataDir, name);
const read = (name) => (fs.existsSync(file(name)) ? JSON.parse(fs.readFileSync(file(name), 'utf8')) : []);
const save = (name, data) => fs.writeFileSync(file(name), JSON.stringify(data, null, 2));
const hash = (password, salt) => crypto.scryptSync(password, salt, 64).toString('hex');

app.post('/api/register', (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || password.length < 6)
    return res.status(400).json({ message: 'Enter a name, a valid email and a password of 6+ characters.' });
  const users = read('credentials.json');
  if (users.some((u) => u.email === email))
    return res.status(409).json({ message: 'This email is already registered.' });
  const salt = crypto.randomBytes(16).toString('hex');
  users.push({ name, email, salt, password: hash(password, salt) });
  save('credentials.json', users);
  res.status(201).json({ name, email });
});

app.post('/api/login', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const user = read('credentials.json').find((u) => u.email === email);
  if (!user || hash(String(req.body.password || ''), user.salt) !== user.password)
    return res.status(401).json({ message: 'Wrong email or password.' });
  res.json({ name: user.name, email });
});

const build = path.join(__dirname, '../client/build');
app.use(express.static(build));
app.get('*', (req, res) => res.sendFile(path.join(build, 'index.html')));

app.listen(5000, () => console.log('API on http://localhost:5000'));
