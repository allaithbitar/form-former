import { Stack } from "@mui/material";
import type {
  TDateFormComponentValidation,
  TFormComponent,
  TNumberFormComponentValidation,
  TSharedFormComponentValidation,
} from "../../../../../types";
import TextFormComponentValidation from "./text-form-component-validation.component";
import NumberFormComponentValidation from "./number-form-component-validation.component";
import DateFormComponentValidation from "./date-form-component-validation.component";
import RadioGroupFormComponentValidation from "./radio-group-form-component-validation.component";
import FormAutocompleteInput from "../../../../inputs/form-autocomplete-input.component";
import AutocompleteFormComponentValidation from "./autocomplete-form-component-validation.component";

const ValidationTab = ({
  inputProperties,
  onChange,
}: {
  inputProperties: TFormComponent;
  onChange: (
    validation:
      | TNumberFormComponentValidation
      | TDateFormComponentValidation
      | TSharedFormComponentValidation,
  ) => void;
}) => {
  return (
    <Stack>
      {(inputProperties.type === "text-field" ||
        inputProperties.type === "text-area") && (
        <TextFormComponentValidation
          validation={inputProperties.validation}
          onChange={(newValidation) => onChange(newValidation!)}
        />
      )}
      {inputProperties.type === "number" && (
        <NumberFormComponentValidation
          validation={inputProperties.validation}
          onChange={(newValidation) => onChange(newValidation!)}
        />
      )}
      {(inputProperties.type === "date" ||
        inputProperties.type === "date-time") && (
        <DateFormComponentValidation
          validation={inputProperties.validation}
          onChange={(newValidation) => onChange(newValidation!)}
        />
      )}
      {inputProperties.type === "radio-group" && (
        <RadioGroupFormComponentValidation
          validation={inputProperties.validation}
          onChange={(newValidation) => onChange(newValidation!)}
        />
      )}
      {inputProperties.type === "autocomplete" && (
        <AutocompleteFormComponentValidation
          validation={inputProperties.validation}
          onChange={(newValidation) => onChange(newValidation!)}
        />
      )}

      {/*       {inputProperties.type === "select" && (
        <SelectFormComponentValidation
          validation={inputProperties.validation}
          onChange={(newValidation) => onChange(newValidation!)}
        />
      )} */}
    </Stack>
  );
};

export default ValidationTab;
