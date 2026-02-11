require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

let corsOption = {
  origin: "http://localhost:5173", // Allow only requests from this origin
  methods: "GET,POST", // Allow only these methods
  allowedHeaders: ["Content-Type", "Authorization"], // Allow only these headers
};

app.use(cors(corsOption));

app.listen(process.env.PORT, () => {
  console.log("Server is at", process.env.PORT);
});
