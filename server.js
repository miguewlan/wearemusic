const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Create transporter
const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: 'miguelrojasweb@gmail.com',
    pass: process.env.EMAIL_PASS // You need to set this environment variable
  }
});

// Route to send email
app.post('/send-email', async (req, res) => {
  const { name, email, motivo, message } = req.body;

  const mailOptions = {
    from: email,
    to: 'miguelrojasweb@gmail.com',
    subject: `Contact Form Message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nMotivo: ${motivo}\n\nMessage:\n${message}`
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Email sent successfully!' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ message: 'Failed to send email.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
