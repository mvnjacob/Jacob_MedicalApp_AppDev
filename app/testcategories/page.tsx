import { sql } from "../lib/db";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

async function createCategory(formData: FormData) {
  "use server";
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  await sql`INSERT INTO testcategories (name, description) VALUES (${name}, ${description})`;
  revalidatePath("/testcategories");
}

async function updateCategory(formData: FormData) {
  "use server";
  const id = formData.get("id") as string;
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  await sql`UPDATE testcategories SET name = ${name}, description = ${description} WHERE id = ${id}`;
  revalidatePath("/testcategories");
}

async function deleteCategory(formData: FormData) {
  "use server";
  const id = formData.get("id") as string;
  await sql`DELETE FROM testcategories WHERE id = ${id}`;
  revalidatePath("/testcategories");
}

export default async function CategoriesPage() {
  const categories = await sql`SELECT * FROM testcategories ORDER BY id`;

  return (
    <main className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Test Categories</h1>

      <form action={createCategory} className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">Add New Category</h2>
        <div className="flex gap-4">
          <input
            name="name"
            placeholder="Name"
            required
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
          />
          <input
            name="description"
            placeholder="Description"
            required
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
          >
            Add
          </button>
        </div>
      </form>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 shadow-sm rounded-lg">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                Category Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                Description
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {categories.rows.map((category) => (
              <tr key={category.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {category.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {category.name}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {category.description}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <form action={updateCategory} className="inline-block mr-2">
                    <input type="hidden" name="id" value={category.id} />
                    <input
                      name="name"
                      defaultValue={category.name}
                      className="px-2 py-1 border border-gray-300 rounded text-sm mr-1"
                    />
                    <input
                      name="description"
                      defaultValue={category.description}
                      className="px-2 py-1 border border-gray-300 rounded text-sm mr-1"
                    />
                    <button
                      type="submit"
                      className="px-2 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
                    >
                      Update
                    </button>
                  </form>
                  <form action={deleteCategory} className="inline-block">
                    <input type="hidden" name="id" value={category.id} />
                    <button
                      type="submit"
                      className="px-2 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
