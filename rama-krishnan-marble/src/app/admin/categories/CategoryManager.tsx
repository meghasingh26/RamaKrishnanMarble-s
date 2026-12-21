"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  is_active: boolean;
};

export default function CategoryManager({
  categories: initialCategories,
}: {
  categories: Category[];
}) {
  const supabase = createClient();

  const [categories, setCategories] = useState(initialCategories);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  function resetForm() {
    setEditingId(null);
    setName("");
    setDescription("");
    setImageUrl("");
  }

  function editCategory(category: Category) {
    setEditingId(category.id);
    setName(category.name);
    setDescription(category.description ?? "");
    setImageUrl(category.image_url ?? "");
    setMessage("");
  }

  async function saveCategory(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const slug = name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const values = {
      name: name.trim(),
      slug,
      description: description.trim(),
      image_url: imageUrl.trim(),
    };

    const result = editingId
      ? await supabase
          .from("categories")
          .update(values)
          .eq("id", editingId)
          .select()
          .single()
      : await supabase
          .from("categories")
          .insert({ ...values, is_active: true })
          .select()
          .single();

    if (result.error) {
      setMessage(result.error.message);
    } else {
      if (editingId) {
        setCategories((current) =>
          current.map((item) =>
            item.id === editingId ? result.data : item
          )
        );
      } else {
        setCategories((current) =>
          [...current, result.data].sort((a, b) =>
            a.name.localeCompare(b.name)
          )
        );
      }

      setMessage(editingId ? "Category updated successfully." : "Category added successfully.");
      resetForm();
    }

    setLoading(false);
  }

  async function toggleCategory(category: Category) {
    setMessage("");

    const { error } = await supabase
      .from("categories")
      .update({ is_active: !category.is_active })
      .eq("id", category.id);

    if (error) {
      setMessage(error.message);
      return;
    }

    setCategories((current) =>
      current.map((item) =>
        item.id === category.id
          ? { ...item, is_active: !item.is_active }
          : item
      )
    );
  }

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-2">
      <section className="border border-stone-200 bg-white p-6">
        <h2 className="font-serif text-xl text-[#292821]">
          {editingId ? "Edit Category" : "Add New Category"}
        </h2>

        <form onSubmit={saveCategory} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-sm text-stone-600">
              Category Name
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Marble"
              className="w-full border border-stone-300 p-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-stone-600">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe this category"
              rows={3}
              className="w-full border border-stone-300 p-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-stone-600">
              Image URL
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="w-full border border-stone-300 p-3 text-sm"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="bg-[#292821] px-6 py-3 text-sm text-white disabled:opacity-50"
            >
              {loading ? "Saving..." : editingId ? "Update Category" : "Add Category"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="border border-stone-300 px-5 py-3 text-sm"
              >
                Cancel
              </button>
            )}
          </div>

          {message && (
            <p className="break-words text-sm text-stone-600">{message}</p>
          )}
        </form>
      </section>

      <section>
        <h2 className="font-serif text-xl text-[#292821]">
          Existing Categories ({categories.length})
        </h2>

        <div className="mt-5 space-y-3">
          {categories.map((category) => (
            <div
              key={category.id}
              className="border border-stone-200 bg-white p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-medium text-[#292821]">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-xs text-stone-500">
                    Slug: {category.slug}
                  </p>
                  <p className="mt-2 text-xs text-stone-500">
                    {category.is_active ? "Active" : "Inactive"}
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => editCategory(category)}
                    className="text-sm text-amber-800 underline"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => toggleCategory(category)}
                    className="text-sm text-stone-600 underline"
                  >
                    {category.is_active ? "Deactivate" : "Activate"}
                  </button>
                </div>
              </div>
            </div>
          ))}

          {categories.length === 0 && (
            <p className="border border-stone-200 bg-white p-5 text-sm text-stone-500">
              No categories found.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
