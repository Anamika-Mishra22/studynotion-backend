const dotenv = require('dotenv').config();
const express = require('express');

const connectDB = require('./config/db');
const cors = require('cors');
const userRoutes = require('./routes/user.route');
const instructorRoutes = require('./routes/Instructor.route');

const courseRoute = require('./routes/course.route')
const sectionRoutes = require('./routes/section.route');
const lectureRoutes = require('./routes/lecture.route');

// Enable CORS
const app = express();
app.use(cors({
    origin: "http://localhost:5173", // frontend origin
    credentials: true,              // allow cookies
  }));
// Load environment variables


// Connect to database
connectDB();
//  

// Middleware to parse JSON
app.use(express.json());

// User routes
app.use('/api/users', userRoutes);
// Instructor routes
app.use('/api/instructors', instructorRoutes);
app.use('/api/courses', courseRoute);
app.use("/api/sections", sectionRoutes);
app.use("/api/lectures", lectureRoutes);

app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

app.get("/test", (req, res) => {
  res.send("API working ✅");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
