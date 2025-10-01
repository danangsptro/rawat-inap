"use client";

import { FormInputProps } from "@/types/types";

export default function FormInput({ label, type = "text", register, error }: FormInputProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="font-medium">{label}</label>
      <input
        {...register}
        type={type}
        className={`border rounded p-2 ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
      {error && <p className="text-sm text-red-500">{error.message}</p>}
    </div>
  );
}
