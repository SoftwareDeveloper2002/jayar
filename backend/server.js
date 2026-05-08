const express = require('express');


const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const USERNAME = 'admin';
const PASSWORD = 'password';

app.get('/', (req, res) => {
  res.send(`
    <h2>Welcome to the Express Server!</h2>
    <p>This server is running and ready to handle requests.</p>
    <form method="POST" action="/login">

      <input type="text" name="username" placeholder="Username" required />

      <input type="password" name="password" placeholder="Password" required />

      <button type="submit">Login</button>
    </form>
    `);
})

app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === USERNAME && password === PASSWORD) {
    res.send(`
      <h2>Login Successful!</h2>
      <p>Welcome, ${username}!</p>
    `);
  } else {
    res.send("<h1>Invalid username or password. please try again.</h1>");
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
})
