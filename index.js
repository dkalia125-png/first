const express = require("express");
const mysql = require("mysql2");

const app = express();
const PORT = 6500;

app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "studentuser",
    password: "student123",
    database: "studentdb"
});


db.connect((err) => {
    if (err) {
        console.error("Connection failed:");
        console.error(err);
        process.exit(1);
    }

    console.log("Connected successfully!");
});

app.get("/", (req, res) => {
    res.send("REST API with MySQL is running...");
});


app.get("/students", (req, res) => {
    const sql = "SELECT * FROM students";

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });
});


app.get("/students/:id", (req, res) => {
    const sql = "SELECT * FROM students WHERE id = ?";

    db.query(sql, [req.params.id], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json(result[0]);
    });
});


app.post("/students", (req, res) => {
    const { name, age } = req.body;

    const sql = "INSERT INTO students(name, age) VALUES(?, ?)";

    db.query(sql, [name, age], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.status(201).json({
            message: "Student added successfully",
            id: result.insertId
        });
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
