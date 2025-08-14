import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

let students = [];

// Fetch initial data from dummyjson.com/users
const loadInitialData = async () => {
  try {
    const res = await fetch("https://dummyjson.com/users");
    const data = await res.json();
    students = data.users.map(user => ({
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      age: user.age,
      gender: user.gender
    }));
    console.log(`Loaded ${students.length} students.`);
  } catch (error) {
    console.error("Error loading data:", error);
  }
};

await loadInitialData();

// GET /students - Retrieve all students
app.get("/students", (req, res) => {
  res.json(students);
});

// POST /students - Add a new student
app.post("/students", (req, res) => {
  const { firstName, lastName, email, age, gender } = req.body;
  if (!firstName || !lastName || !email) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  const newStudent = {
    id: students.length ? students[students.length - 1].id + 1 : 1,
    firstName,
    lastName,
    email,
    age: age || null,
    gender: gender || null
  };
  students.push(newStudent);
  res.status(201).json(newStudent);
});

// GET /students/:id - Retrieve student by ID
app.get("/students/:id", (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }
  res.json(student);
});

// GET /dashboard/stats - Basic stats
app.get("/dashboard/stats", (req, res) => {
  const total = students.length;
  const avgAge =
    total > 0
      ? (students.reduce((sum, s) => sum + (s.age || 0), 0) / total).toFixed(2)
      : 0;
  const genderCount = students.reduce((acc, s) => {
    acc[s.gender] = (acc[s.gender] || 0) + 1;
    return acc;
  }, {});
  res.json({ totalStudents: total, averageAge: avgAge, genderDistribution: genderCount });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
