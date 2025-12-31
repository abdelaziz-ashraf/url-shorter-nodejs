const express = require('express');
require('dotenv').config();

const app = express();

app.use(express.json());

const dbConnection = require('./config/connectDB');
dbConnection
    .authenticate()
    .then(() => {
        console.log('Database connected...');
        // ensure models/tables exist - create if missing
        dbConnection.sync()
            .then(() => console.log('Database models synced'))
            .catch(err => console.log('Sync error: ' + err));
    })
    .catch(err => console.log('Error: ' + err)
);

app.get('/add-to-filter', require('./controllers/ShorterController').getFilter);

app.get('/', (req, res) => {
    res.status(200).send('OK');
});

app.use('/api/urls', require('./routes/shorter'));

app.listen(process.env.PORT || 3000, () => {
    console.log(`Server is running on port ${process.env.PORT || 3000}`);
}); 