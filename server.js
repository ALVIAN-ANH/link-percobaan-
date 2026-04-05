const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static('public'));

app.post('/submit', (req, res) => {
    const { email, password } = req.body;
    
    console.log("===== USER DATA ======");
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Waktu:", new Date().toLocaleString());
    console.log("======================");

    res.json({ message: "ok" });
});

app.listen(PORT, () => {
    console.log(`Server jalan di http://localhost:${PORT}`);
});