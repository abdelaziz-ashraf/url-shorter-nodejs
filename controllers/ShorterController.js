const URL = require('../models/URL');
const { nanoid } = require('nanoid');
const logger = require('../config/logger');

const {BloomFilter} = require('bloom-filters')
let filter = new BloomFilter(1000000, 4)

module.exports.getFilter = async (req, res) => {
    const allData = await URL.findAll();
     allData.forEach(record => {
        filter.add(record.short_url);
    });
    res.status(200).json({ message: 'Filter populated', count: allData.length });
};



module.exports.shorten = async (req, res) => {
    const longUrl = req.body.url;
    if (!longUrl) {
        return res.status(400).json({ error: 'URL is required' });
    }
    
    try {
        const code = nanoid(7);
        await URL.create({ long_url: longUrl, short_url: code });

        // respond with a full short URL
        const base = process.env.BASE_URL || `http://localhost:${process.env.PORT || 3000}/api/urls`;
        const shortUrl = `${base}/${code}`;

        filter.add(code);

        return res.status(201).json({ shortUrl });
    } catch (err) {
        console.error('DB insert error:', err);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
};

module.exports.redirect = async(req, res) => {
    const { shortUrl } = req.params;
    if (!shortUrl) return res.status(400).json({ error: 'shortUrl param required' });

    if(!filter.has(shortUrl)) {
        logger.info('URL not found');
        return res.status(404).json({ error:'URL not found'});
    }


    try {        
        const record = await URL.findOne({ where: { short_url: shortUrl } });
        if (record) {

            if (!/^https?:\/\//i.test(record.long_url)) {
                record.long_url = 'https://' + record.long_url;
            }
            
            logger.info('Redirecting to long URL', { longUrl: record.long_url });

            return res.redirect(record.long_url);
        }
        logger.info('URL not found', { shortUrl });
        return res.status(404).json({ error: 'URL not found' });
    } catch (error) {
        console.error('Redirect error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
}; 