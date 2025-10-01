import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Patient, PatientClass } from "@/types/patient";
import dummyData from "@/store/dummyPatients.json";

// Tipe minimal pasien dari JSON dummy
interface RawPatient {
  class: string | number;
  [key: string]: unknown;
}

// Tipe untuk Zustand state
interface PatientState {
  patients: Patient[];
  isLoading: boolean;
  fetchPatients: () => Promise<void>;
  addPatient: (patient: Omit<Patient, "createdAt" | "updatedAt">) => void;
  updatePatient: (
    patient: Omit<Patient, "createdAt" | "updatedAt"> & { id: string }
  ) => void;
  deletePatient: (id: string) => void;
  clearPatients: () => void;
}

// Fungsi untuk parsing dummy data (mengubah "class" string jadi number enum)
const parseDummyPatients = (patientsFromJson: RawPatient[]): Patient[] => {
  return patientsFromJson.map((p) => ({
    ...p,
    class: Number(p.class) as PatientClass,
  })) as Patient[];
};

export const usePatientStore = create<PatientState>()(
  persist(
    (set) => ({
      patients: [],
      isLoading: false,

      // Fungsi fetch yang mensimulasikan loading delay 500ms
      fetchPatients: async () => {
        set({ isLoading: true });

        await new Promise((resolve) => setTimeout(resolve, 500)); // delay 500ms

        set((state) => {
          if (state.patients.length > 0) {
            // Kalau sudah ada data pasien (dari localStorage), return state apa adanya
            return { isLoading: false };
          } else {
            // Kalau belum ada data, load dari dummy
            const parsed = parseDummyPatients(dummyData.patients);
            return { patients: parsed, isLoading: false };
          }
        });
      },

      addPatient: (patient) =>
        set((state) => {
          const now = new Date().toISOString();
          return {
            patients: [
              ...state.patients,
              { ...patient, createdAt: now, updatedAt: now },
            ],
          };
        }),

      updatePatient: (updatedPatient) =>
        set((state) => ({
          patients: state.patients.map((p) =>
            p.id === updatedPatient.id
              ? {
                  ...p,
                  ...updatedPatient,
                  createdAt: p.createdAt, // pertahankan tanggal awal
                  updatedAt: new Date().toISOString(),
                }
              : p
          ),
        })),

      deletePatient: (id) =>
        set((state) => ({
          patients: state.patients.filter((p) => p.id !== id),
        })),

      clearPatients: () => set({ patients: [] }),
    }),
    {
      name: "patient-storage", // nama key untuk localStorage
    }
  )
);
