"use server";

import fs from "fs/promises";
import path from "path";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const filePath = path.join(process.cwd(), "courses.json");

// ✅ READ
export async function getCourses() {
  try {
    const file = await fs.readFile(filePath, "utf-8");
    return JSON.parse(file);
  } catch {
    return [];
  }
}

// ✅ WRITE
export default async function createCourse(formdata) {
  const newCourse = {
    id: Date.now(), // unique id
    courseName: formdata.get("courseName"),
    courseDescription: formdata.get("courseDescription"),
    courseTeacher: formdata.get("courseTeacher"),
    coursePrice: formdata.get("price"),
  };

  let courses = [];

  try {
    const file = await fs.readFile(filePath, "utf-8");
    courses = JSON.parse(file);
  } catch {}

  courses.push(newCourse);

  await fs.writeFile(filePath, JSON.stringify(courses, null, 2));

  // 🔥 refresh + navigate
  revalidatePath("/mycourses");
  redirect("/mycourses");
}