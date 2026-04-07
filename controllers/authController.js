const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = (req, res) => {
  const { email, password } = req.body;

  if (!email){
    res.json("email is needed.... by strict for deepnaker......")
  }
  if (!password){
    res.json("password is needed.... by strict for deepnaker......")
  }

  const hashed = bcrypt.hashSync(password, 10);

  db.query(
    "INSERT INTO users (email, password) VALUES (?, ?)",
    [email, hashed],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "User Registered" });
    }
  );
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    (err, result) => {
     console.log(`line no. 34 this the result ${JSON.stringify(result[0])}`);
      
      if (err) return res.status(500).json(err);

      if (result.length === 0)
        return res.status(404).json({ message: "User not found" });

      const user = result[0];

      const isMatch = bcrypt.compareSync(password, user.password);

      if (!isMatch)
        return res.status(400).json({ message: "Invalid credentials" });

      const token = jwt.sign(
        { id: user.id }, // data 
        "secretkey", // screket code 
         {expiresIn: "1h", } // expire
    );

      res.json({ token, massage:"u got the response0" });
    }
  );
};