import type { TRadioGroupFormComponentProps } from "../../../../../types";
import RequiredValidationOption from "./required-validation-option.component";

const RadioGroupFormComponentValidation = ({
  validation,
  onChange,
}: {
  validation: TRadioGroupFormComponentProps["validation"];
  onChange: (
    newValidation: TRadioGroupFormComponentProps["validation"],
  ) => void;
}) => {
  const handleChange = (
    key: keyof (TRadioGroupFormComponentProps["validation"] & {
      required: boolean;
    }),
    value: boolean,
  ) => {
    onChange({ ...validation, [key]: value });
  };
  return (
    <RequiredValidationOption
      value={validation?.required ?? false}
      onChange={(value) => handleChange("required", value)}
    />
  );
};

export default RadioGroupFormComponentValidation;
