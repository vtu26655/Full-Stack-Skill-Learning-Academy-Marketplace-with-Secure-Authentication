const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ROUTES
const authRoutes = require("./routes/authRoutes");
const courseRoutes = require("./routes/courseRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);

// DB CONNECTION
mongoose.connect("mongodb://127.0.0.1:27017/skillacademy")
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("API Running");
});

// ADD MULTIPLE COURSES (for demo)
const Course = require("./models/Course");

app.get("/add-course", async (req, res) => {
  const courses = [
    {
      title: "React Basics",
      description: "Learn React from scratch",
      price: 999,
      instructor: "Admin"
    },
    {
      title: "Node.js Backend",
      description: "Build APIs using Node.js",
      price: 1499,
      instructor: "Admin"
    },
    {
      title: "Full Stack Development",
      description: "Complete MERN stack",
      price: 1999,
      instructor: "Admin"
    }
  ];

  await Course.insertMany(courses);
  res.send("Courses Added Successfully");
});

// OPTIONAL: DELETE ALL COURSES (for reset)
app.get("/delete-all", async (req, res) => {
  await Course.deleteMany({});
  res.send("All courses deleted");
});

// START SERVER
app.listen(5000, () => console.log("Server running on port 5000"));