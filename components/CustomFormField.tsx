"use client";

import { Control, FieldPath, FieldValues } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormFieldType } from "./forms/PatientForm";

type FormFieldType =
  | "input"
  | "textarea"
  | "phoneInput"
  | "checkbox"
  | "datePicker"
  | "select"
  | "skeleton";

interface CustomProps<T extends FieldValues> {
  control: Control<any>;
  name: string;
  fieldType: FormFieldType;
  label: string;
  placeholder?: string;
  iconSrc?: string;
  iconAlt?: string;
}

const CustomFormField = <T extends FieldValues>({
  control,
  name,
  fieldType,
  label,
  placeholder,
}: CustomProps<T>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex-1">
          {fieldType !==FormFieldType.CHECKBOX && label}
          <FormLabel>{label}</FormLabel>

          
        </FormItem>
      )}
    />
  );
};

export default CustomFormField;
