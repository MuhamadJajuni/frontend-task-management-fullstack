import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-linear-to-br from-blue-50 to-blue-100 flex items-center justify-center px-4">
      <div className="max-w-2xl text-center bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Task Management System
        </h1>

        <p className="text-gray-600 mb-6">
          Simple full-stack application built with{" "}
          <span className="font-medium text-gray-800">
            NestJS, PostgreSQL, and Next.js
          </span>
          .
        </p>

        <p className="text-sm text-gray-500 mb-8">
          Developed by <span className="font-medium">Muhamad Jajuni</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/login"
            className="rounded-lg bg-blue-600 px-6 py-2 text-white font-medium hover:bg-blue-700 transition"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-lg border border-blue-600 px-6 py-2 text-blue-600 font-medium hover:bg-blue-50 transition"
          >
            Register
          </Link>
        </div>
      </div>
    </main>
  );
}
