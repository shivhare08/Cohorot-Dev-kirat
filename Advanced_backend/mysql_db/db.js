const mysql = require('mysql2/promise')

const pool = mysql.createPool({
    host: '127.0.0.1',       // host for connection
    port: 3306,              // default port for mysql is 3306
    database: 'SQL_WITH_NODEJS',// database from which we want to connect our node application
    user: 'root',            // username of the mysql connection
    password: 'Everything08', // pa  ssword of the mysql connection

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0

});

module.exports = pool

//for multiple databse
// const pool1 = mysql.createPool({
//     host: '127.0.0.1',
//     port: 3306,
//     database: 'SQL_WITH_NODEJS',
//     user: 'root',
//     password: process.env.DB_PASSWORD,
//     waitForConnections: true,
//     connectionLimit: 10
// });

// const pool2 = mysql.createPool({
//     host: '127.0.0.1',
//     port: 3306,
//     database: 'JOB_PORTAL',
//     user: 'root',
//     password: process.env.DB_PASSWORD,
//     waitForConnections: true,
//     connectionLimit: 10
// });