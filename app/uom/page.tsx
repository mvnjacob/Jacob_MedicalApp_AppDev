import { sql } from "../lib/db";
import { revalidatePath } from "next/cache";

// Forces Next.js to fetch fresh data on every page load
export const dynamic = "force-dynamic";

async function createUOM(formData: FormData) {
  "use server";
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  await sql`INSERT INTO uom (name, description) VALUES (${name}, ${description})`;
  revalidatePath("/uom");
}

async function updateUOM(formData: FormData) {
  "use server";
  const id = formData.get("id") as string;
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  await sql`UPDATE uom SET name = ${name}, description = ${description} WHERE id = ${id}`;
  revalidatePath("/uom");
}

async function deleteUOM(formData: FormData) {
  "use server";
  const id = formData.get("id") as string;
  await sql`DELETE FROM uom WHERE id = ${id}`;
  revalidatePath("/uom");
}

export default async function UOMPage() {
  const uoms = await sql`SELECT * FROM uom ORDER BY id`;

  return (
    <main className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Units of Measure (UOM)</h1>

      <form action={createUOM} className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">Add New UOM</h2>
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
                Name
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
            {uoms.rows.map((uom) => (
              <tr key={uom.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {uom.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {uom.name}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {uom.description}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <form action={updateUOM} className="inline-block mr-2">
                    <input type="hidden" name="id" value={uom.id} />
                    <input
                      name="name"
                      defaultValue={uom.name}
                      className="px-2 py-1 border border-gray-300 rounded text-sm mr-1"
                    />
                    <input
                      name="description"
                      defaultValue={uom.description}
                      className="px-2 py-1 border border-gray-300 rounded text-sm mr-1"
                    />
                    <button
                      type="submit"
                      className="px-2 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
                    >
                      Update
                    </button>
                  </form>
                  <form action={deleteUOM} className="inline-block">
                    <input type="hidden" name="id" value={uom.id} />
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
