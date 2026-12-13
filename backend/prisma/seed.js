
import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client.ts";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const adapter = new PrismaMariaDb(process.env.DATABASE_URL);
const prisma = new PrismaClient({ adapter });

async function main() {
  const students = await prisma.student.createMany({
    data: [
      {
        firstName: "John",
        lastName: "Smith",
        email: "john@example.com",
        age: 21,
        course: "Computer Science",
      },
      {
        firstName: "Emma",
        lastName: "Wilson",
        email: "emma@example.com",
        age: 22,
        course: "Information Technology",
      },
      {
        firstName: "David",
        lastName: "Brown",
        email: "david@example.com",
        age: 20,
        course: "Software Engineering",
      },
      {
        firstName: "Sophia",
        lastName: "Taylor",
        email: "sophia@example.com",
        age: 23,
        course: "Data Science",
      },
      {
        firstName: "Michael",
        lastName: "Davis",
        email: "michael@example.com",
        age: 21,
        course: "Cyber Security",
      },
    ],
    skipDuplicates: true,
  });

  console.log(`${students.count} students inserted successfully.`);
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
