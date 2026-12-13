import prisma from "../lib/prisma.js";

// Create a new student
export const createStudent = async (req, res) => {
  try {
    const { firstName, lastName, email, age, course } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !email || age === undefined || !course) {
      return res.status(400).json({
        message: "All student fields are required",
      });
    }

    // Insert student into database
    const student = await prisma.student.create({
      data: {
        firstName,
        lastName,
        email,
        age: Number(age),
        course,
      },
    });

    return res.status(201).json({
      message: "Student created successfully",
      data: student,
    });

  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({
        message: "Email already exists",
      });
    }

    console.error(error);
    return res.status(500).json({
      message: "Failed to create student",
    });
  }
};

// Get all students
export const getAllStudents = async (req, res) => {
  try {
    const students = await prisma.student.findMany();

    return res.status(200).json({
      message: "Students retrieved successfully",
      data: students,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Failed to retrieve students",
    });
  }
};

// Get student by ID
export const getStudentById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid student ID",
      });
    }

    const student = await prisma.student.findUnique({
      where: { id },
    });

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    return res.status(200).json({
      message: "Student retrieved successfully",
      data: student,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Failed to retrieve student",
    });
  }
};

// Update student
export const updateStudent = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { firstName, lastName, email, age, course } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid student ID",
      });
    }

    const existingStudent = await prisma.student.findUnique({
      where: { id },
    });

    if (!existingStudent) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    const updatedStudent = await prisma.student.update({
      where: { id },
      data: {
        ...(firstName !== undefined && { firstName }),
        ...(lastName !== undefined && { lastName }),
        ...(email !== undefined && { email }),
        ...(age !== undefined && { age: Number(age) }),
        ...(course !== undefined && { course }),
      },
    });

    return res.status(200).json({
      message: "Student updated successfully",
      data: updatedStudent,
    });

  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({
        message: "Email already exists",
      });
    }

    console.error(error);
    return res.status(500).json({
      message: "Failed to update student",
    });
  }
};

// Delete student
export const deleteStudent = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid student ID",
      });
    }

    const student = await prisma.student.findUnique({
      where: { id },
    });

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    await prisma.student.delete({
      where: { id },
    });

    return res.status(200).json({
      message: "Student deleted successfully",
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Failed to delete student",
    });
  }
};