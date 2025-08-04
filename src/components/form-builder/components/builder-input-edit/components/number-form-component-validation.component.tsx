import { Stack } from "@mui/material";
import type {
  TNumberFormComponentProps,
  TNumberFormComponentValidation,
} from "../../../../../types";
import FormNumberInput from "../../../../inputs/form-number-input.component";
import RequiredValidationOption from "./required-validation-option.component";

const NumberFormComponentValidation = ({
  validation,
  onChange,
}: {
  validation: TNumberFormComponentProps["validation"];
  onChange: (newValidation: TNumberFormComponentProps["validation"]) => void;
}) => {
  const handleChange = (
    key: keyof (TNumberFormComponentValidation & { required: boolean }),
    value: number | string | boolean,
  ) => {
    console.log();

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
      <FormNumberInput
        label="Min Length"
        value={validation?.minValue ?? ""}
        onChange={(value) => handleChange("minValue", value)}
      />
      <FormNumberInput
        label="Max Length"
        value={validation?.maxValue ?? ""}
        onChange={(value) => handleChange("maxValue", value)}
      />
    </Stack>
  );
};

export default NumberFormComponentValidation;
