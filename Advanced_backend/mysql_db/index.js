const mysql = require('mysql2')
const express = require('express')

const app = express();
app.use(express.json())

const connection = mysql.createConnection({
    host: '127.0.0.1',       // host for connection
    port: 3306,              // default port for mysql is 3306
    database: 'intellect',        // database from which we want to connect our node application
    user: 'root',            // username of the mysql connection
    password: 'Everything08' // password of the mysql connection
});

connection.connect(function(err) {
  if (err) throw err;
  console.log("Connected!");
});

// executing connection
connection.connect(function(err) {
    if (err) {
        console.log("error occurred while connecting");
    } else {
        console.log("connection created with mysql successfully");
    }
});

