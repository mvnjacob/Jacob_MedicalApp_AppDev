import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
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
          <span className="text-lg font-semibold text-slate-800">
            MedDashboard
          </span>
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
            className="px-4 py-2 text-sm text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            Units of Measure
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <main className="max-w-5xl mx-auto px-8 py-20">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full mb-4 uppercase tracking-wide">
            Medical Reference System
          </span>
          <h1 className="text-5xl font-bold text-slate-900 mb-4 leading-tight">
            Medical Test
            <span className="text-blue-600"> Dashboard</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            A centralized reference for medical test categories, diagnostic
            tests, and units of measurement.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/categories"
            className="group bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all"
          >
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2563eb"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
            </div>
            <h2 className="text-lg font-semibold text-slate-800 mb-2">
              Test Categories
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              Browse all medical test categories and their descriptions.
            </p>
            <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
              View categories
              <svg
                className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </Link>

          <Link
            href="/medicaltests"
            className="group bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all"
          >
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-100 transition-colors">
              <svg
                width="22"
                height="22"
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
            <h2 className="text-lg font-semibold text-slate-800 mb-2">
              Medical Tests
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              View all diagnostic tests with normal ranges and associated units.
            </p>
            <div className="mt-4 flex items-center text-green-600 text-sm font-medium">
              View tests
              <svg
                className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </Link>

          <Link
            href="/uom"
            className="group bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all"
          >
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-purple-100 transition-colors">
              <svg
                width="22"
                height="22"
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
            <h2 className="text-lg font-semibold text-slate-800 mb-2">
              Units of Measure
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              Reference guide for all units of measurement used in medical
              testing.
            </p>
            <div className="mt-4 flex items-center text-purple-600 text-sm font-medium">
              View units
              <svg
                className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-sm text-slate-400">
        Medical Dashboard — AppDev Project
      </footer>
    </div>
  );
}
