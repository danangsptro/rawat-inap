"use client";

import React from "react";
import { Trash2, Edit2 } from "lucide-react";
import { TableProps } from "@/types/patient";

const classColors: Record<string, string> = {
  "1": "bg-green-100 text-green-800",
  "2": "bg-blue-100 text-blue-800",
  "3": "bg-purple-100 text-purple-800",
  "VIP": "bg-yellow-100 text-yellow-800",
};

export default function Table({ patients, onEdit, onDelete }: TableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 shadow rounded-xl">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Nama</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">NIK</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Diagnosa</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Tanggal Masuk</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Dokter</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Kamar</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Kelas</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Aksi</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {patients.map((p) => (
            <tr key={p.id} className="hover:bg-gray-50 transition duration-200">
              <td className="px-4 py-3">{p.name}</td>
              <td className="px-4 py-3">{p.nik}</td>
              <td className="px-4 py-3">{p.diagnosis}</td>
              <td className="px-4 py-3">{p.admissionDate}</td>
              <td className="px-4 py-3">{p.doctor}</td>
              <td className="px-4 py-3">{p.room}</td>
              
              <td className="px-4 py-3">
                {p.class ? (
                  <span
                    className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                      classColors[p.class] || "bg-gray-200 text-gray-800"
                    }`}
                  >
                    Kelas {p.class}
                  </span>
                ) : (
                  <span className="inline-block px-3 py-1 text-xs font-medium bg-gray-100 text-gray-500 rounded-full">
                    -
                  </span>
                )}
              </td>
              <td className="px-4 py-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => onEdit(p.id)}
                  className="flex items-center gap-1 px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                >
                  <Edit2 className="w-4 h-4" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(p.id)}
                  className="flex items-center gap-1 px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition"
                >
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
