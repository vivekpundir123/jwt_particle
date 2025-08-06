const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

const SECRET_KEY = 'secret123';

app.get("/" ,(req , res)=>{
  res.send("hello")
})

app.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Dummy login check
  if (email === 'user@test.com' && password === '1234') {
    const token = jwt.sign({ email }, SECRET_KEY, { expiresIn: '1h' });

    // Print token in console
    console.log("Generated Token:", token);

    // Send token in response
    res.json({
      message: 'Login success',
      token: token
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
