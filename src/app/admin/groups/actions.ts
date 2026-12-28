"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE_NAME, getAdminPassword, verifyAdminToken } from "@/lib/admin-auth";
import { createGroup, updateGroup } from "@/lib/groups/group-store";
import { getMockExamConfig } from "@/lib/mock-exams/configs";

async function requireAdmin() {
  const password = getAdminPassword();
  if (!password || !verifyAdminToken((await cookies()).get(ADMIN_COOKIE_NAME)?.value, password)) redirect("/admin/stats");
}

export async function createGroupAction(formData: FormData) {
  await requireAdmin();
  const name = String(formData.get("name") ?? "").replace(/\s+/g, " ").trim().slice(0, 80);
  const seats = Math.floor(Number(formData.get("seats")));
  const examSlugs = [...new Set(formData.getAll("exam").map(String))]
    .filter((slug) => getMockExamConfig(slug)?.status === "live");
  // Every exam adds an entry to the learner's cookie, which has to stay under 4 KB.
  if (name.length < 2 || !(seats >= 1 && seats <= 5000) || examSlugs.length < 1 || examSlugs.length > 10) {
    redirect("/admin/groups?error=1");
  }
  await createGroup({ name, seats, examSlugs });
  redirect("/admin/groups");
}

export async function updateGroupAction(formData: FormData) {
  await requireAdmin();
  const seats = Math.floor(Number(formData.get("seats")));
  await updateGroup(String(formData.get("id") ?? ""), {
    open: formData.get("open") === "on",
    ...(seats >= 1 && seats <= 5000 ? { seats } : {}),
  });
  revalidatePath("/admin/groups");
}
