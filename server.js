const express = require('express');
const bodyParser = require('body-parser');
const certificateRoutes = require('./routes/certificateRoutes');

const app = express();
app.use(bodyParser.json());

app.use('/api/certificates', certificateRoutes);

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
