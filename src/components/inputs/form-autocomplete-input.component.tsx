import {
  Autocomplete,
  FormControl,
  FormHelperText,
  TextField,
} from "@mui/material";
import type { ComponentProps } from "react";
import type {
  TListItem,
  TSharedFormComponentProps,
  TSharedFormComponentValidation,
} from "../../types";
import RequiredLabel from "../shared/required-label.component";

type Props<X, Y, T extends TListItem<X, Y>, V extends boolean = false> = Omit<
  ComponentProps<typeof Autocomplete<T, V>>,
  "renderInput" | "options" | "value" | "onChange" | "multiple"
> &
  TSharedFormComponentValidation &
  Omit<TSharedFormComponentProps<TListItem>, "value" | "onChange"> & {
    options?: T[];
    textFieldProps?: ComponentProps<typeof TextField>;
    multiple?: V;
    onChange?: V extends true
      ? (value: T[]) => void
      : (value: T | null) => void;
    value?: V extends true ? T[] : T | null;
  };

function FormAutocompleteInput<
  X,
  Y,
  T extends TListItem<X, Y>,
  V extends boolean = false,
>({
  label,
  helperText,
  textFieldProps,
  options,
  value,
  onChange,
  multiple,
  errorText,
  required,
  ...props
}: Props<X, Y, T, V>) {
  return (
    <FormControl fullWidth error={!!errorText}>
      <RequiredLabel required={required}>{label}</RequiredLabel>
      <Autocomplete
        multiple={multiple}
        options={options ?? []}
        value={(multiple ? (Array.isArray(value) ? value : []) : value) as any}
        onChange={(_, v) => onChange?.(v as any)}
        getOptionKey={(option: any) => option.value}
        getOptionLabel={(option: any) => option.label || ""}
        sx={{ width: "100%" }}
        {...props}
        renderInput={(renderInputProps) => (
          <TextField
            {...renderInputProps}
            {...textFieldProps}
            error={!!errorText}
          />
        )}
      />
      {(errorText || helperText) && (
        <FormHelperText>{errorText || helperText}</FormHelperText>
      )}
    </FormControl>
  );
}

export default FormAutocompleteInput;
