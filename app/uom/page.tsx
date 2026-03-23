import { pool } from "../lib/db";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function UOMPage() {
  try {
    const { rows: uoms } = await pool.query("SELECT * FROM uom ORDER BY id;");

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
              className="px-4 py-2 text-sm text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              Medical Tests
            </Link>
            <Link
              href="/uom"
              className="px-4 py-2 text-sm text-blue-600 bg-blue-50 rounded-lg font-medium"
            >
              Units of Measure
            </Link>
          </nav>
        </header>

        <main className="max-w-5xl mx-auto px-8 py-10">
          {/* Page Title */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#9333ea"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 3h18v18H3zM9 9h6M9 12h6M9 15h4" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-slate-900">
                Units of Measure
              </h1>
            </div>
            <p className="text-slate-500 text-sm">{uoms.length} units found</p>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="min-w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider w-16">
                    ID
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {uoms.map((uom, index) => (
                  <tr
                    key={index}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm text-slate-400 font-mono">
                      {uom.id}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 text-sm font-medium font-mono">
                        {uom.name}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      {uom.description}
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
