export enum PatientClass {
  KELAS_1 = 1,
  KELAS_2 = 2,
  KELAS_3 = 3,
  VIP = 4,
}

export interface Patient {
  id: string;
  name: string;
  nik: string;
  diagnosis: string;
  admissionDate: string;
  doctor: string;
  room: string;
  class: PatientClass;  
  createdAt: string;
  updatedAt: string;
}

export interface TableProps {
  patients: Patient[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}