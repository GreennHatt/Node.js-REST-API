const express = require("express");
const Joi = require("joi");

const app = express();

app.use(express.json());

// Fake Database
const courses = [
  { id: 1, name: "Course1" },
  { id: 2, name: "Course2" },
  { id: 3, name: "Course3" },
];

// ======================
// HOME ROUTE
// ======================
app.get("/", (req, res) => {
  res.send("Hello World");
});

// ======================
// GET ALL COURSES
// ======================
app.get("/api/courses", (req, res) => {
  res.send(courses);
});

// ======================
// GET COURSE BY ID
// ======================
app.get("/api/courses/:id", (req, res) => {
  const course = courses.find(
    (c) => c.id === parseInt(req.params.id)
  );

  if (!course) {
    return res.status(404).send("Course not found.");
  }

  res.send(course);
});

// ======================
// CREATE COURSE
// ======================
app.post("/api/courses", (req, res) => {
  const { error } = validateCourse(req.body);

  if (error) {
    return res.status(400).send(error.details[0].message);
  }

  const course = {
    id: courses.length + 1,
    name: req.body.name,
  };

  courses.push(course);

  res.status(201).send(course);
});

// ======================
// UPDATE COURSE
// ======================
app.put("/api/courses/:id", (req, res) => {
  const course = courses.find(
    (c) => c.id === parseInt(req.params.id)
  );

  if (!course) {
    return res.status(404).send("Course not found.");
  }

  const { error } = validateCourse(req.body);

  if (error) {
    return res.status(400).send(error.details[0].message);
  }

  course.name = req.body.name;

  res.send(course);
});

// ======================
// DELETE COURSE
// ======================
app.delete("/api/courses/:id", (req, res) => {
  const course = courses.find(
    (c) => c.id === parseInt(req.params.id)
  );

  if (!course) {
    return res.status(404).send("Course not found.");
  }

  const index = courses.indexOf(course);

  courses.splice(index, 1);

  res.send(course);
});


function validateCourse(course) {
  const schema = Joi.object({
    name: Joi.string().min(3).required(),
  });

  return schema.validate(course);
}

// ======================
// SERVER
// ======================
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Listening on port ${port}...`);
});