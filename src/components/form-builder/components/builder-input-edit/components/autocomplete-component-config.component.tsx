import { Stack } from "@mui/material";
import type { TAutocompleteFormComponentProps } from "../../../../../types";
import FormCheckbxInput from "../../../../inputs/form-checkbox-input.component";
import ItemsSourceConfig from "./items-source-config.component";

const AutocompleteFormComponentConfig = ({
  config,
  onChange,
}: {
  config: TAutocompleteFormComponentProps["config"];
  onChange: (config: TAutocompleteFormComponentProps["config"]) => void;
}) => {
  return (
    <Stack gap={1}>
      <FormCheckbxInput
        label="Mutli"
        value={config.isMulti}
        onChange={(v) => onChange({ ...config, isMulti: v })}
      />
      <ItemsSourceConfig
        source={config as any}
        onChange={(v) => onChange({ ...config, ...v })}
      />
    </Stack>
  );
};

export default AutocompleteFormComponentConfig;
