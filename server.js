process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Routes
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/views/index.html');
});

app.get('/contact', (req, res) => {
    res.sendFile(__dirname + '/views/contact.html');
});

// Contact form handler
app.post('/send', (req, res) => {

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'sujayvelapure2005@gmail.com',
            pass: 'APP_PASSWORD'   // 16-char app password, no spaces
        }
    });

    const mailOptions = {
        from: 'sujayvelapure2005@gmail.com',
        to: 'sujayvelapure2005@gmail.com',
        subject: 'New Contact Form Message',
        text: `Name: ${req.body.name}
Email: ${req.body.email}
Message: ${req.body.message}`
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log("EMAIL ERROR 👇");
            console.log(error);
            res.send('Error sending email. Check CMD console.');
        } else {
            console.log('EMAIL SENT ✅');
            console.log(info.response);
            res.send('Message sent successfully!');
        }
    });
});

// Server start
app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
