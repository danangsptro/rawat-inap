import * as z from "zod";

export const patientFormSchema = z.object({
  name: z.string().min(1, "Nama wajib diisi"),
  nik: z.string().length(16, "NIK harus 16 digit"),
  diagnosis: z.string().min(1, "Diagnosa wajib diisi"),
  admissionDate: z.string().min(1, "Tanggal wajib diisi"),
  doctor: z.string().min(1, "Dokter wajib diisi"),
  room: z.string().min(1, "Ruangan wajib diisi"),
  class: z.enum(["1", "2", "3", "4"], { message: "Kelas wajib dipilih" }),
});

export type PatientFormData = z.infer<typeof patientFormSchema>;
