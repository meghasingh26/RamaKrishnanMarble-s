import { Suspense } from "react";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import CategoryManager from "./CategoryManager";

export const instant = false;
export default function CategoriesPage() {
  return (
    <Suspense fallback={<p className="p-8">Loading categories...</p>}>
      <CategoriesPageContent />
    </Suspense>
  );
}

async function CategoriesPageContent() {
  await io();

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: admin } = await supabase
    .from("admin_users")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();

  if (!admin) {
    redirect("/admin/login");
  }

  const { data: categories, error } = await supabase
    .from("categories")
    .select("id, name, slug, description, image_url, is_active")
    .order("name");

  return (
    <main className="min-h-screen bg-[#f7f5f0] px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <a
          href="/admin/dashboard"
          className="text-sm text-stone-600 hover:text-amber-800"
        >
          ← Back to Dashboard
        </a>

        <h1 className="mt-6 font-serif text-3xl text-[#292821]">
          Manage Categories
        </h1>

        <p className="mt-2 text-stone-500">
          Add and manage your marble, granite and tiles categories.
        </p>

        {error ? (
          <p className="mt-6 text-red-700">
            Could not load categories. Please check your Supabase settings.
          </p>
        ) : (
          <CategoryManager categories={categories ?? []} />
        )}
      </div>
    </main>
  );
}
