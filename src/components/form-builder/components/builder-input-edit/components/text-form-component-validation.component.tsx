import { Stack } from "@mui/material";
import type {
  ITextFormComponentProps,
  ITextFormComponentValidation,
} from "../../../../../types";
import FormNumberInput from "../../../../inputs/form-number-input.component";
import RequiredValidationOption from "./required-validation-option.component";

const TextFormComponentValidation = ({
  validation,
  onChange,
}: {
  validation: ITextFormComponentProps["validation"];
  onChange: (newValidation: ITextFormComponentProps["validation"]) => void;
}) => {
  const handleChange = (
    key: keyof (ITextFormComponentValidation & { required: boolean }),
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
        value={validation?.minLength ?? ""}
        onChange={(value) => handleChange("minLength", value)}
      />
      <FormNumberInput
        label="Max Length"
        value={validation?.maxLength ?? ""}
        onChange={(value) => handleChange("maxLength", value)}
      />
    </Stack>
  );
};

export default TextFormComponentValidation;
