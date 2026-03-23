import { sql } from "../lib/db";
import { revalidatePath } from "next/cache";

// This forces Next.js to dynamically render the page so it shows fresh DB data
export const dynamic = "force-dynamic";

async function createMedicalTest(formData: FormData) {
  "use server";
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const iduom = parseInt(formData.get("iduom") as string);
  const idcategory = parseInt(formData.get("idcategory") as string);
  const normalmin = parseFloat(formData.get("normalmin") as string);
  const normalmax = parseFloat(formData.get("normalmax") as string);
  await sql`INSERT INTO medicaltests (name, description, iduom, idcategory, normalmin, normalmax) VALUES (${name}, ${description}, ${iduom}, ${idcategory}, ${normalmin}, ${normalmax})`;
  revalidatePath("/medicaltests");
}

async function updateMedicalTest(formData: FormData) {
  "use server";
  const id = formData.get("id") as string;
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const iduom = parseInt(formData.get("iduom") as string);
  const idcategory = parseInt(formData.get("idcategory") as string);
  const normalmin = parseFloat(formData.get("normalmin") as string);
  const normalmax = parseFloat(formData.get("normalmax") as string);
  await sql`UPDATE medicaltests SET name = ${name}, description = ${description}, iduom = ${iduom}, idcategory = ${idcategory}, normalmin = ${normalmin}, normalmax = ${normalmax} WHERE id = ${id}`;
  revalidatePath("/medicaltests");
}

async function deleteMedicalTest(formData: FormData) {
  "use server";
  const id = formData.get("id") as string;
  await sql`DELETE FROM medicaltests WHERE id = ${id}`;
  revalidatePath("/medicaltests");
}

export default async function MedicalTestsPage() {
  // Execute the exact raw SQL JOIN query required by the assignment
  const tests = await sql`
    SELECT mt.id, mt.name, mt.description, tc.name AS category, u.name AS unit, mt.normalmin, mt.normalmax, mt.idcategory, mt.iduom
    FROM medicaltests mt
    JOIN testcategories tc ON mt.idcategory = tc.id
    JOIN uom u ON mt.iduom = u.id;
  `;

  const uoms = await sql`SELECT id, name FROM uom ORDER BY name`;
  const categories =
    await sql`SELECT id, name FROM testcategories ORDER BY name`;

  return (
    <main className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Medical Tests</h1>

      <form
        action={createMedicalTest}
        className="mb-6 p-4 bg-gray-50 rounded-lg"
      >
        <h2 className="text-xl font-semibold mb-4">Add New Medical Test</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <input
            name="name"
            placeholder="Test Name"
            required
            className="px-3 py-2 border border-gray-300 rounded-md"
          />
          <input
            name="description"
            placeholder="Description"
            required
            className="px-3 py-2 border border-gray-300 rounded-md"
          />
          <select
            name="idcategory"
            required
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">Select Category</option>
            {categories.rows.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          <select
            name="iduom"
            required
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">Select Unit</option>
            {uoms.rows.map((uom) => (
              <option key={uom.id} value={uom.id}>
                {uom.name}
              </option>
            ))}
          </select>
          <input
            name="normalmin"
            type="number"
            step="0.01"
            placeholder="Normal Min"
            required
            className="px-3 py-2 border border-gray-300 rounded-md"
          />
          <input
            name="normalmax"
            type="number"
            step="0.01"
            placeholder="Normal Max"
            required
            className="px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
        <button
          type="submit"
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Add Test
        </button>
      </form>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 shadow-sm rounded-lg">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                Test Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                Unit
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                Min
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                Max
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {tests.rows.map((test) => (
              <tr key={test.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {test.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {test.category}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {test.unit}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {test.normalmin}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {test.normalmax}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <form
                    action={updateMedicalTest}
                    className="inline-block mr-2"
                  >
                    <input type="hidden" name="id" value={test.id} />
                    <input
                      name="name"
                      defaultValue={test.name}
                      className="px-2 py-1 border border-gray-300 rounded text-sm mr-1"
                    />
                    <input
                      name="description"
                      defaultValue={test.description}
                      placeholder="Description"
                      className="px-2 py-1 border border-gray-300 rounded text-sm mr-1"
                    />
                    <select
                      name="idcategory"
                      className="px-2 py-1 border border-gray-300 rounded text-sm mr-1"
                    >
                      {categories.rows.map((cat) => (
                        <option
                          key={cat.id}
                          value={cat.id}
                          selected={cat.id === test.idcategory}
                        >
                          {cat.name}
                        </option>
                      ))}
                    </select>
                    <select
                      name="iduom"
                      className="px-2 py-1 border border-gray-300 rounded text-sm mr-1"
                    >
                      {uoms.rows.map((uom) => (
                        <option
                          key={uom.id}
                          value={uom.id}
                          selected={uom.id === test.iduom}
                        >
                          {uom.name}
                        </option>
                      ))}
                    </select>
                    <input
                      name="normalmin"
                      type="number"
                      step="0.01"
                      defaultValue={test.normalmin}
                      className="px-2 py-1 border border-gray-300 rounded text-sm mr-1"
                    />
                    <input
                      name="normalmax"
                      type="number"
                      step="0.01"
                      defaultValue={test.normalmax}
                      className="px-2 py-1 border border-gray-300 rounded text-sm mr-1"
                    />
                    <button
                      type="submit"
                      className="px-2 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
                    >
                      Update
                    </button>
                  </form>
                  <form action={deleteMedicalTest} className="inline-block">
                    <input type="hidden" name="id" value={test.id} />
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
