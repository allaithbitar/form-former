import { FormControl, FormHelperText, FormLabel } from "@mui/material";
import {
  DesktopDateTimePicker,
  LocalizationProvider,
} from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import type { ComponentProps } from "react";
import type {
  TSharedFormComponentProps,
  TSharedFormComponentValidation,
} from "../../types";
import { isValid, parseISO } from "date-fns";
import RequiredLabel from "../shared/required-label.component";
import { DEFAULT_DATE_TIME_FORMAT } from "../../constants";

type Props = Omit<
  ComponentProps<typeof DesktopDateTimePicker>,
  "value" | "onChange"
> &
  TSharedFormComponentProps<string> &
  TSharedFormComponentValidation;

const FormDateTimeInput = ({
  label,
  helperText,
  value,
  required,
  errorText,
  onChange,
  ...props
}: Props) => {
  return (
    <FormControl fullWidth error={!!errorText}>
      <RequiredLabel required={required}>{label ?? "Date Time"}</RequiredLabel>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <DesktopDateTimePicker
          slotProps={{
            textField: {
              error: !!errorText,
            },
          }}
          format={DEFAULT_DATE_TIME_FORMAT}
          value={!!value && isValid(new Date(value)) ? parseISO(value) : null}
          onChange={(val) => onChange?.(val?.toISOString() ?? "")}
          {...props}
        />
      </LocalizationProvider>
      {(errorText || helperText) && (
        <FormHelperText>{errorText || helperText}</FormHelperText>
      )}
    </FormControl>
  );
};

export default FormDateTimeInput;
