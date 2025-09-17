const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

exports.generateCertificate = async ({ name, gstNumber, businessName, businessAddress }) => {
    const template = fs.readFileSync(path.join(__dirname, '../templates/certificateTemplate.html'), 'utf-8');
    const filledTemplate = template
        .replace('{{NAME}}', name)
        .replace('{{GST}}', gstNumber)
        .replace('{{BUSINESS_NAME}}', businessName)
        .replace('{{ADDRESS}}', businessAddress);

    const outputDir = path.join(__dirname, '../outputs/certificates');
    if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

    const pdfPath = path.join(outputDir, `${name}_certificate.pdf`);
    const jpgPath = path.join(outputDir, `${name}_certificate.jpg`);

    // Generate PDF using puppeteer
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.setContent(filledTemplate, { waitUntil: 'load' });
    await page.pdf({ path: pdfPath, format: 'A4' });
    await page.screenshot({ path: jpgPath, type: 'jpeg', fullPage: true });
    await browser.close();

    return { pdfPath, jpgPath };
};
