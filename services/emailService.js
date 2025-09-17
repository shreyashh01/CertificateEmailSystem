const transporter = require('../config/nodemailer');

exports.sendCertificate = async (toEmail, pdfPath, jpgPath) => {
    const mailOptions = {
        from: 'shreyashnyk1@gmail.com',
        to: toEmail,
        subject: 'Your Certificate',
        text: 'Please find attached your certificate in PDF and JPG formats.',
        attachments: [
        { filename: 'certificate.pdf', path: pdfPath },
        { filename: 'certificate.jpg', path: jpgPath }
        ]
    };

    return transporter.sendMail(mailOptions);
};
