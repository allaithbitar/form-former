import FormCheckbxInput from "../../../../inputs/form-checkbox-input.component";

const RequiredValidationOption = ({
  value,
  onChange,
}: {
  value?: boolean;
  onChange: (value: boolean) => void;
}) => {
  return (
    <FormCheckbxInput
      label="Required"
      value={value ?? false}
      onChange={onChange}
    />
  );
};

export default RequiredValidationOption;
