import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const pass = await bcrypt.hash("password123", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@kalvi.dev" },
    update: {},
    create: { name: "Asha Admin", email: "admin@kalvi.dev", password: pass, role: "ADMIN" },
  });

  const instructor = await prisma.user.upsert({
    where: { email: "instructor@kalvi.dev" },
    update: {},
    create: { name: "Ilango Instructor", email: "instructor@kalvi.dev", password: pass, role: "INSTRUCTOR" },
  });

  const student = await prisma.user.upsert({
    where: { email: "student@kalvi.dev" },
    update: {},
    create: { name: "Selvi Student", email: "student@kalvi.dev", password: pass, role: "STUDENT" },
  });

  const course = await prisma.course.create({
    data: {
      title: "Foundations of Web Development",
      description:
        "Start from a blank editor and finish with a working site. HTML structure, CSS layout, and the JavaScript that ties them together.",
      published: true,
      instructorId: instructor.id,
      lessons: {
        create: [
          { title: "How the web works", content: "Browsers, servers, and the request/response cycle. What actually happens when you type a URL.", order: 1 },
          { title: "HTML: structure first", content: "Semantic elements, document outline, and why divs are a last resort.", order: 2 },
          { title: "CSS: the box model", content: "Margin, border, padding, content. Flexbox for one dimension, grid for two.", order: 3 },
          { title: "JavaScript: making it move", content: "Variables, functions, events, and updating the DOM.", order: 4 },
        ],
      },
    },
  });

  await prisma.course.create({
    data: {
      title: "PostgreSQL for Application Developers",
      description: "Schemas, indexes, transactions, and the queries behind every real product.",
      published: true,
      instructorId: instructor.id,
      lessons: {
        create: [
          { title: "Relational thinking", content: "Tables, rows, keys, and normal forms without the jargon.", order: 1 },
          { title: "Joins that make sense", content: "Inner, left, and when each is the right tool.", order: 2 },
          { title: "Transactions & integrity", content: "ACID, constraints, and letting the database defend your data.", order: 3 },
        ],
      },
    },
  });

  await prisma.enrollment.create({
    data: { studentId: student.id, courseId: course.id },
  });

  console.log("Seeded:", { admin: admin.email, instructor: instructor.email, student: student.email });
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
