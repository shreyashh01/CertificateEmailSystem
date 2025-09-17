const certificateService = require('../services/certificateService');
const emailService = require('../services/emailService');

exports.generateAndSendCertificate = async (req, res) => {
    try {
        const { name, email, gstNumber, businessName, businessAddress } = req.body;

        // Generate certificate (PDF + JPG)
        const { pdfPath, jpgPath } = await certificateService.generateCertificate({
        name, gstNumber, businessName, businessAddress
        });

        // Send email with attachments
        await emailService.sendCertificate(email, pdfPath, jpgPath);

        res.status(200).json({ message: "Certificate generated and sent successfully!" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Something went wrong" });
    }
};
