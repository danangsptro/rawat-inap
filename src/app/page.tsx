"use client";

import Link from "next/link";
import { ClipboardList, Users } from "lucide-react";

export default function HomePage() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-gradient-to-tr from-blue-50 via-white to-blue-100 px-6">
      <div className="max-w-3xl w-full space-y-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">
            Modul Rawat Inap
          </h1>
          <p className="text-gray-500 text-lg">
            Silakan pilih menu di bawah untuk mengelola data pasien rawat inap.
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Link
            href="/patients/form"
            className="flex flex-col items-center justify-center bg-white hover:bg-blue-50 border border-gray-200 shadow-md rounded-2xl p-8 transition transform hover:scale-[1.02]"
          >
            <ClipboardList className="w-10 h-10 text-blue-600 mb-3" />
            <span className="text-lg font-semibold text-gray-700">
              Form Pasien Masuk
            </span>
            <p className="text-sm text-gray-500 mt-1 text-center">
              Input data pasien baru yang masuk ke rawat inap.
            </p>
          </Link>

          <Link
            href="/patients"
            className="flex flex-col items-center justify-center bg-white hover:bg-green-50 border border-gray-200 shadow-md rounded-2xl p-8 transition transform hover:scale-[1.02]"
          >
            <Users className="w-10 h-10 text-green-600 mb-3" />
            <span className="text-lg font-semibold text-gray-700">
              Daftar Pasien Aktif
            </span>
            <p className="text-sm text-gray-500 mt-1 text-center">
              Lihat dan kelola daftar pasien rawat inap aktif.
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}
