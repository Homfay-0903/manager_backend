const mysql = require('mysql')

const db = mysql.createPool({
    host: 'localhost',
    user: 'back_systerm',
    password: '123456',
    database: 'back_systerm'
})

module.exports = db