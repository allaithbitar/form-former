import { FormControl, FormHelperText, OutlinedInput } from "@mui/material";
import type { ComponentProps } from "react";
import type { TSharedFormComponentProps } from "../../types";
import RequiredLabel from "../shared/required-label.component";

type Props = Omit<ComponentProps<typeof OutlinedInput>, "value" | "onChange"> &
  TSharedFormComponentProps<string>;

const FormTextField = ({
  label,
  helperText,
  value,
  onChange,
  errorText,
  required,
  ...props
}: Props) => {
  console.log({ helperText });

  return (
    <FormControl fullWidth error={!!errorText}>
      <RequiredLabel required={required}>{label ?? "Text Field"}</RequiredLabel>
      <OutlinedInput
        notched={false}
        fullWidth
        {...props}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
      />
      {(errorText || helperText) && (
        <FormHelperText>{errorText || helperText}</FormHelperText>
      )}
    </FormControl>
  );
};

export default FormTextField;
