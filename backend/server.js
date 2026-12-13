
import express from "express";
import { register } from "tsx/esm/api";

// Prisma Client is generated as TypeScript. Register tsx before those
// modules load so `node server.js` can import the .ts client.
register();

const { default: studentRoutes } = await import("./routes/studentRoutes.js");

const app = express();
const PORT = 5000;

// Middleware to parse JSON requests
app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
  res.json({
    message: "Student Management API is running",
  });
});

// Student API routes
app.use("/api/students", studentRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
