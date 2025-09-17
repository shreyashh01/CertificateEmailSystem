const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'shreyashnyk1@gmail.com',    
        pass: '' //use ur own app pass, 
    }
});

module.exports = transporter;
