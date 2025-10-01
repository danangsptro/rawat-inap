"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { v4 as uuidv4 } from "uuid";
import { ArrowLeft } from "lucide-react";

import { usePatientStore } from "@/store/patientStore";
import FormInput from "@/components/FormInput";
import { PatientClass } from "@/types/patient";

import { patientFormSchema, PatientFormData } from "@/validations/patientFormSchema";

export default function FormPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const addPatient = usePatientStore((s) => s.addPatient);
  const updatePatient = usePatientStore((s) => s.updatePatient);
  const patients = usePatientStore((s) => s.patients);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<PatientFormData>({
    resolver: zodResolver(patientFormSchema),
  });

  // Prefill form kalau edit
  useEffect(() => {
    if (id) {
      const existing = patients.find((p) => p.id === id);
      if (existing) {
        reset({
          name: existing.name,
          nik: existing.nik,
          diagnosis: existing.diagnosis,
          admissionDate: existing.admissionDate,
          doctor: existing.doctor,
          room: existing.room,
          class: String(existing.class) as "1" | "2" | "3" | "4",
        });
      }
    }
  }, [id, patients, reset]);

  const onSubmit = (data: PatientFormData) => {
    // Cek duplikat NIK (kecuali pasien yang lagi di-edit)
    const duplicate = patients.find((p) => p.nik === data.nik && p.id !== id);

    if (duplicate) {
      setError("nik", { message: "NIK sudah terdaftar untuk pasien lain!" });
      return;
    }

    const patientClass = Number(data.class) as PatientClass;

    if (id) {
      updatePatient({ id, ...data, class: patientClass });
    } else {
      addPatient({
        id: uuidv4(),
        ...data,
        class: patientClass,
      });
    }

    router.push("/patients");
  };

  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-50 p-6">
      <div className="w-full max-w-lg bg-white shadow-lg rounded-2xl p-8 space-y-6">
        {/* Header */}
        <div className="space-y-1 text-center">
          <h1 className="text-2xl font-bold text-gray-800">
            {id ? "Edit Data Pasien" : "Form Pasien Masuk"}
          </h1>
          <p className="text-gray-500 text-sm">
            {id
              ? "Ubah data pasien rawat inap."
              : "Isi data pasien rawat inap dengan lengkap."}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          <FormInput label="Nama" register={register("name")} error={errors.name} />
          <FormInput label="NIK" register={register("nik")} error={errors.nik} />
          <FormInput label="Diagnosa" register={register("diagnosis")} error={errors.diagnosis} />
          <FormInput
            label="Tanggal Masuk"
            type="date"
            register={register("admissionDate")}
            error={errors.admissionDate}
          />
          <FormInput label="Dokter" register={register("doctor")} error={errors.doctor} />
          <FormInput label="Ruangan" register={register("room")} error={errors.room} />

          {/* Select kelas */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kelas</label>
            <select
              {...register("class")}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">-- Pilih Kelas --</option>
              <option value="1">Kelas 1</option>
              <option value="2">Kelas 2</option>
              <option value="3">Kelas 3</option>
              <option value="4">VIP</option>
            </select>
            {errors.class && (
              <p className="text-red-500 text-sm mt-1">{errors.class.message}</p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-between gap-3 pt-4">
            <Link
              href="/patients"
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Batal
            </Link>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-lg shadow transition"
            >
              {id ? "Update" : "Simpan"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
