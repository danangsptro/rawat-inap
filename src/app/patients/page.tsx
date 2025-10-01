"use client";

import { usePatientStore } from "@/store/patientStore";
import Table from "@/components/Table";
import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { Search, Trash2, Home } from "lucide-react";
import { useRouter } from "next/navigation";

export default function PatientsPage() {
  const router = useRouter();
  const patients = usePatientStore((s) => s.patients);
  const isLoading = usePatientStore((s) => s.isLoading);
  const fetchPatients = usePatientStore((s) => s.fetchPatients);

  const clearPatients = usePatientStore((s) => s.clearPatients);
  const deletePatient = usePatientStore((s) => s.deletePatient);

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "date">("date");
  const [page, setPage] = useState(1);
  const perPage = 5;
  const [hasFetched, setHasFetched] = useState(false);

  // Memuat data pasien saat pertama kali komponen dimuat
  useEffect(() => {
    if (!hasFetched) {
      fetchPatients().then(() => setHasFetched(true));
    }
  }, [hasFetched, fetchPatients]);

  // filter & sort
  const filtered = useMemo(() => {
    let data = [...patients];

    // filter
    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter(
        (p) => p.name.toLowerCase().includes(q) || p.nik.includes(q)
      );
    }

    // sorting
    if (sortBy === "name") {
      data.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      data.sort(
        (a, b) =>
          new Date(b.admissionDate).getTime() -
          new Date(a.admissionDate).getTime()
      );
    }

    return data;
  }, [patients, search, sortBy]);

  // pagination
  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const handleEdit = (id: string) => {
    router.push(`/patients/form?id=${id}`);
  };

  const handleDelete = (id: string) => {
    if (confirm("Apakah yakin ingin menghapus pasien ini?")) {
      deletePatient(id);
    }
  };

  return (
    <main className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-800">
              Daftar Pasien Aktif
            </h1>
            {patients.length > 0 && (
              <span className="bg-blue-100 text-blue-700 text-sm font-medium px-3 py-1 rounded-full">
                {patients.length} pasien
              </span>
            )}
          </div>

          <div className="flex gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium px-5 py-2 rounded-lg shadow transition"
            >
              <Home className="w-5 h-5" />
              Home
            </Link>

            {patients.length > 0 && (
              <button
                onClick={clearPatients}
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-medium px-5 py-2 rounded-lg shadow transition"
              >
                <Trash2 className="w-5 h-5" />
                Hapus Semua
              </button>
            )}
          </div>
        </div>

        {/* Search + Sorting */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari nama atau NIK..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1); // reset page kalau cari
              }}
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "name" | "date")}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          >
            <option value="date">Sort by Tanggal Masuk</option>
            <option value="name">Sort by Nama</option>
          </select>
        </div>

        {/* Table / Empty State */}
        <div className="bg-white rounded-xl shadow p-6">
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Memuat data pasien...</p>
            </div>
          ) : paginated.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Tidak ada data pasien</p>
            </div>
          ) : (
            <Table
              patients={paginated}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 pt-6">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              Prev
            </button>

            {/* Page numbers */}
            <div className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (num) => (
                  <button
                    key={num}
                    onClick={() => setPage(num)}
                    className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition
                    ${
                      num === page
                        ? "bg-blue-600 text-white shadow"
                        : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {num}
                  </button>
                )
              )}
            </div>

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
