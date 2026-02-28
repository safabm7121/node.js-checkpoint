const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'email@gmail.com',
    pass: 'your-password'
  }
});

const mailOptions = {
  from: 'email@gmail.com',
  to: 'email@gmail.com',
  subject: 'Test Email',
  text: 'Hello from Node.js'
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log(error);
  } else {
    console.log('Email sent: ' + info.response);
  }
});