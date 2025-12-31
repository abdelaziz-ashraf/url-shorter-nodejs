const Sequelize = require('sequelize')
const Model = Sequelize.Model;

class URL extends Model {}

URL.init({
    long_url:{
        type: Sequelize.STRING,
        allowNull: false
    }, 
    short_url:{
        type: Sequelize.STRING,
        allowNull: false
    }
}, {
    sequelize: require('../config/connectDB'),
    modelName: 'url'
})

module.exports = URL;