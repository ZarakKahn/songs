const express = require('express');
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 8001;
const JWT_SECRET = 'your-secret-key';

app.use(cors());
app.use(express.json());

// Middleware to verify JWT token
const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];

  if (!token) {
    return res.status(403).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

// Welcome page API
app.get('/', (req, res) => {
  res.send('Welcome to Mp3 Bee');

});

// get all music api
app.get('/api/music', (req, res) => {
  const musicFilePath = path.join(__dirname, 'music.json');
  fs.readFile(musicFilePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Error reading music file');
    }
    res.json(JSON.parse(data));
    console.log('Received login:', req.body);
  });
});

// user login api
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  const usersFilePath = path.join(__dirname, 'user.json');
  fs.readFile(usersFilePath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading users file:', err);
      return res.status(500).send('Error reading users file');
    }

    let users;
    try {
      users = JSON.parse(data);
    } catch (parseErr) {
      console.error('Error parsing users file:', parseErr);
      return res.status(500).send('Invalid users file format');
    }

    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
      // Generate JWT token
      const token = jwt.sign(
        { userId: user.id, username: user.username },
        JWT_SECRET,
        { expiresIn: '24h' }
      );
      
      res.status(200).json({
        success: true,
        message: 'Login successful',
        token: token
      });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  });
});

// contact form api

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  const contactFilePath = path.join(__dirname, 'contact.json');
  fs.readFile(contactFilePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Error reading contact file');
    }
    const contacts = JSON.parse(data);
    contacts.push({ name, email, message });
    fs.writeFile(contactFilePath, JSON.stringify(contacts), (err) => {
      if (err) {
        return res.status(500).send('Error writing contact file');
      }
      res.status(200).send('Contact form submitted');
    });
  }
  )
}
)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
