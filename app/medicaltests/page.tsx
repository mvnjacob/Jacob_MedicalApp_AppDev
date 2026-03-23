import { pool } from "../lib/db";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function MedicalTestsPage() {
  try {
    const { rows: tests } = await pool.query(`
      SELECT mt.name, tc.name AS category, u.name AS unit, mt.normalmin, mt.normalmax
      FROM medicaltests mt
      JOIN testcategories tc ON mt.idcategory = tc.id
      JOIN uom u ON mt.iduom = u.id;
    `);

    return (
      <div className="min-h-screen bg-slate-50">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
            </div>
            <Link
              href="/"
              className="text-lg font-semibold text-slate-800 hover:text-blue-600 transition-colors"
            >
              MedDashboard
            </Link>
          </div>
          <nav className="flex items-center gap-1">
            <Link
              href="/categories"
              className="px-4 py-2 text-sm text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              Categories
            </Link>
            <Link
              href="/medicaltests"
              className="px-4 py-2 text-sm text-blue-600 bg-blue-50 rounded-lg font-medium"
            >
              Medical Tests
            </Link>
            <Link
              href="/uom"
              className="px-4 py-2 text-sm text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              Units of Measure
            </Link>
          </nav>
        </header>

        <main className="max-w-5xl mx-auto px-8 py-10">
          {/* Page Title */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#16a34a"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-slate-900">
                Medical Tests
              </h1>
            </div>
            <p className="text-slate-500 text-sm">{tests.length} tests found</p>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="min-w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Test Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Unit
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Normal Range
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tests.map((test, index) => (
                  <tr
                    key={index}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-slate-900">
                      {test.name}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-medium">
                        {test.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 font-mono">
                      {test.unit}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 text-sm text-slate-700">
                        <span className="px-2 py-0.5 bg-green-50 text-green-700 rounded text-xs font-mono">
                          {test.normalmin}
                        </span>
                        <span className="text-slate-400">—</span>
                        <span className="px-2 py-0.5 bg-green-50 text-green-700 rounded text-xs font-mono">
                          {test.normalmax}
                        </span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    );
  } catch (error) {
    return (
      <main className="p-8">
        <h1 className="text-2xl font-bold text-red-600">Database Error</h1>
        <pre className="mt-4 p-4 bg-red-50 text-red-800 rounded">
          {String(error)}
        </pre>
      </main>
    );
  }
}
