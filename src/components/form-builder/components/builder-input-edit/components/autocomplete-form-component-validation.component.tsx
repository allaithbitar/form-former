import type { TAutocompleteFormComponentProps } from "../../../../../types";
import RequiredValidationOption from "./required-validation-option.component";

const AutocompleteFormComponentValidation = ({
  validation,
  onChange,
}: {
  validation: TAutocompleteFormComponentProps["validation"];
  onChange: (
    newValidation: TAutocompleteFormComponentProps["validation"],
  ) => void;
}) => {
  const handleChange = (
    key: keyof (TAutocompleteFormComponentProps["validation"] & {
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

export default AutocompleteFormComponentValidation;
