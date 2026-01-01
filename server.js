const express = require("express");
const app = express();

app.use(express.json());

let patients = [];
let idCounter = 1;


app.post("/patients", (req, res) => {
  const newPatients = req.body;

  
  if (!Array.isArray(newPatients)) {
    return res.status(400).json({ message: "Send data as array" });
  }

  newPatients.forEach(patient => {
    patient.id = idCounter++;
    patients.push(patient);
  });

  res.status(201).json({
    message: "Patients added successfully",
    patients
  });
});


app.get("/patients", (req, res) => {
  res.json(patients);
});


app.put("/patients/:id", (req, res) => {
  const patient = patients.find(p => p.id == req.params.id);

  if (!patient) {
    return res.status(404).json({ message: "Patient not found" });
  }

  
  if (req.body.age) {
    patient.age = req.body.age;
  }

  if (req.body.disease) {
    patient.disease = req.body.disease;
  }

  res.json({
    message: "Patient updated successfully",
    patient
  });
});


app.delete("/patients/:id", (req, res) => {
  patients = patients.filter(p => p.id != req.params.id);

  res.json({ message: "Patient deleted successfully" });
});

app.listen(3000, () => {
  console.log("Hospital CRUD Server running on port 3000");
});
