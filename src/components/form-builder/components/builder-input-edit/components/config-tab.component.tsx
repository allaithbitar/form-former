import type {
  TAutocompleteFormComponentProps,
  TRadioGroupFormComponentProps,
} from "../../../../../types";
import AutocompleteFormComponentConfig from "./autocomplete-component-config.component";
import ItemsSourceConfig from "./items-source-config.component";

const RadioGroupConfig = ({
  config,
  onChange,
}: {
  config: TRadioGroupFormComponentProps["config"];
  onChange: (value: TRadioGroupFormComponentProps["config"]) => void;
}) => {
  return <ItemsSourceConfig source={config as any} onChange={onChange} />;
};

const ConfigTab = ({
  type,
  config,
  onChange,
}:
  | {
      type: "radio-group";
      config: TRadioGroupFormComponentProps["config"];
      onChange: (config: TRadioGroupFormComponentProps["config"]) => void;
    }
  | {
      type: "autocomplete";
      config: TAutocompleteFormComponentProps["config"];
      onChange: (config: TAutocompleteFormComponentProps["config"]) => void;
    }) => {
  if (type === "autocomplete")
    return (
      <AutocompleteFormComponentConfig config={config} onChange={onChange} />
    );

  return <RadioGroupConfig config={config} onChange={onChange} />;
};

export default ConfigTab;
