
import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client.ts";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

// Configure MySQL database adapter
const adapter = new PrismaMariaDb(process.env.DATABASE_URL);

// Create Prisma Client instance
const prisma = new PrismaClient({ adapter });

export default prisma;
