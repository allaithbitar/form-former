import type { TSelectFormComponentProps } from "../../../../../types";
import RequiredValidationOption from "./required-validation-option.component";

const SelectFormComponentValidation = ({
  validation,
  onChange,
}: {
  validation: TSelectFormComponentProps["validation"];
  onChange: (newValidation: TSelectFormComponentProps["validation"]) => void;
}) => {
  const handleChange = (
    key: keyof (TSelectFormComponentProps["validation"] & {
      required: boolean;
    }),
    value: boolean,
  ) => {
    onChange({ ...validation, [key]: value });
  };
  return (
    <div>
      <RequiredValidationOption
        value={validation?.required ?? false}
        onChange={(value) => handleChange("required", value)}
      />
    </div>
  );
};

export default SelectFormComponentValidation;
