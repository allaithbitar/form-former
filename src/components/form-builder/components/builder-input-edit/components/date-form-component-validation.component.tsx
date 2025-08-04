import { Stack } from "@mui/material";
import type {
  TDateFormComponentProps,
  TDateFormComponentValidation,
} from "../../../../../types";
import FormDateInput from "../../../../inputs/form-date-input-component";
import RequiredValidationOption from "./required-validation-option.component";

const DateFormComponentValidation = ({
  validation,
  onChange,
}: {
  validation: TDateFormComponentProps["validation"];
  onChange: (newValidation: TDateFormComponentProps["validation"]) => void;
}) => {
  const handleChange = (
    key: keyof (TDateFormComponentValidation & { required: boolean }),
    value: number | string | boolean,
  ) => {
    console.log(key, value);

    const clone = structuredClone(validation ?? {});
    if (typeof value === "string" && value === "") {
      delete (clone as any)[key];
      onChange(clone);
      return;
    }

    onChange({ ...validation, [key]: value });
  };
  return (
    <Stack gap={2}>
      <RequiredValidationOption
        value={validation?.required ?? false}
        onChange={(value) => handleChange("required", value)}
      />
      <FormDateInput
        label="Min Date"
        value={validation?.minDate ?? ""}
        onChange={(value) => handleChange("minDate", value)}
      />
      <FormDateInput
        label="Max Date"
        value={validation?.maxDate ?? ""}
        onChange={(value) => handleChange("maxDate", value)}
      />
    </Stack>
  );
};

export default DateFormComponentValidation;
