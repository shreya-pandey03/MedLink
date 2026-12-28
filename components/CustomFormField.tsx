"use client";

import type { Control, FieldPath, FieldValues } from "react-hook-form";
import Image from "next/image";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export enum FormFieldType {
  INPUT = "input",
  TEXTAREA = "textarea",
  PHONE_INPUT = "phoneInput",
  CHECKBOX = "checkbox",
  DATE_PICKER = "datePicker",
  SELECT = "select",
  SKELETON = "skeleton",
}

interface CustomProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  fieldType: FormFieldType;
  label?: string;
  placeholder?: string;
  iconSrc?: string;
  iconAlt?: string;
  disabled?: boolean;
  dateFormat?: string;
  showTimeSelect?: boolean;
  children?: React.ReactNode;
  renderSkeleton?: (field: any) => React.ReactNode;
}

const RenderField = <T extends FieldValues>({field,props,}: {field: any;props: CustomProps<T>;}) => {
const { fieldType, placeholder, iconSrc , iconAlt } = props;

     switch (fieldType){
      case FormFieldType.INPUT:
    return(
      <div className="flex rounded-md border border-dark-500 bg-dark-400">
        {iconSrc && (
          <Image
            src={iconSrc}
            height={24}
            width={24}
            alt={iconAlt || "icon"}
            className="ml-2"
            />
        )}
        <FormControl>
          <Input 
          placeholder={placeholder}
         {...field}
          />
        </FormControl>
      </div>
    )

      default:
        break;
     }
};


const CustomFormField = <T extends FieldValues>(props: CustomProps<T>) => {
  const { control, name, label, fieldType } = props;

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex-1">
          {fieldType !== FormFieldType.CHECKBOX && label && (
            <FormLabel>{label}</FormLabel>
          )}

          <RenderField field={field} props={props} />

          <FormMessage  className="shad-error"/>
        </FormItem>
      )}
    />
  );
};

export default CustomFormField;
