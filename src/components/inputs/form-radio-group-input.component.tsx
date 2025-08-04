import {
  FormControl,
  FormControlLabel,
  FormHelperText,
  Radio,
  RadioGroup,
} from "@mui/material";
import type {
  TListItem,
  TSharedFormComponentProps,
  TSharedFormComponentValidation,
} from "../../types";
import RequiredLabel from "../shared/required-label.component";

type Props = TSharedFormComponentProps<TListItem> &
  TSharedFormComponentValidation & {
    options?: TListItem[];
  };

const FormRadioGroupInput = ({
  label,
  helperText,
  value,
  onChange,
  errorText,
  required,
  options,
}: Props) => {
  return (
    <FormControl fullWidth error={!!errorText}>
      <RequiredLabel required={required}>{label}</RequiredLabel>
      <RadioGroup value={value?.value ?? ""}>
        {options?.map((o) => (
          <FormControlLabel
            key={o.value}
            onClick={() => onChange?.(o)}
            value={o.value}
            control={<Radio />}
            label={o.label}
          />
        ))}
      </RadioGroup>
      {(errorText || helperText) && (
        <FormHelperText>{errorText || helperText}</FormHelperText>
      )}
    </FormControl>
  );
};

export default FormRadioGroupInput;
