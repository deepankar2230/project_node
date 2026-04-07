const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "testdb"
});

db.connect((err) => {
  if (err) {
    console.log("line 12 DB Error:", err);
  } else {
    console.log("line 14 MySQL Connected");
  }
});

module.exports = db;