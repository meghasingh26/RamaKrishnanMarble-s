
import { Suspense } from "react";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

export default function AdminDashboard() {
  return (
    <Suspense
      fallback={
        <p className="p-8 text-stone-600">Loading dashboard...</p>
      }
    >
      <AdminDashboardContent />
    </Suspense>
  );
}

async function AdminDashboardContent() {
  await io();

  const supabase = await createClient();

  // Verify the logged-in user
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  // Verify administrator access
  const { data: admin, error } = await supabase
    .from("admin_users")
    .select("id, email, username")
    .eq("id", user.id)
    .maybeSingle();

  if (error || !admin) {
    redirect("/admin/login");
  }

  return (
    <main className="min-h-screen bg-[#f7f5f0]">
      <header className="flex items-center justify-between border-b border-stone-200 bg-white px-8 py-5">
        <div>
          <h1 className="font-serif text-xl tracking-wider text-[#292821]">
            RAMA KRISHNAN
          </h1>
          <p className="text-xs tracking-widest text-stone-500">
            ADMIN DASHBOARD
          </p>
        </div>

        <p className="text-sm text-stone-600">
          Welcome, {admin.username}
        </p>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="font-serif text-3xl text-[#292821]">
          Dashboard Overview
        </h2>

        <p className="mt-2 text-stone-500">
          Manage your Rama Krishnan Marble website from here.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Categories",
              description: "Manage marble, granite and tiles categories.",
              link: "/admin/categories",
            },
            {
              title: "Products",
              description: "Add, edit and manage your products.",
              link: "/admin/products",
            },
            {
              title: "Product Images",
              description: "Upload and manage product photographs.",
              link: "/admin/product-images",
            },
            {
              title: "Enquiries",
              description: "View customer enquiries and requests.",
              link: "/admin/enquiries",
            },
            {
              title: "Containers",
              description: "Manage container and loading information.",
              link: "/admin/containers",
            },
          ].map((item) => (
            <a
              key={item.title}
              href={item.link}
              className="block border border-stone-200 bg-white p-7 shadow-sm transition hover:border-amber-700 hover:shadow-md"
            >
              <h3 className="font-serif text-xl text-[#292821]">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-stone-500">
                {item.description}
              </p>

              <p className="mt-5 text-sm text-amber-800">
                Manage →
              </p>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
