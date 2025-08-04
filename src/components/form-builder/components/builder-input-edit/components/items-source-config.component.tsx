import { useMemo } from "react";
import type { TSourceConfig } from "../../../../../types";
import FormAutocompleteInput from "../../../../inputs/form-autocomplete-input.component";
import { Stack } from "@mui/material";
import StaticSourceConfig from "./static-source-config.component";
import UrlSourceConfig from "./url-source-config.component";

const options = [
  { label: "Static", value: "static" },
  { label: "Lookup", value: "lookup" },
  { label: "URL", value: "url" },
];

const ItemsSourceConfig = ({
  source,
  onChange,
}: {
  source: TSourceConfig;
  onChange: (source: TSourceConfig) => void;
}) => {
  const selectedSourceOption = useMemo(
    () => options.find((o) => o.value === source.sourceType) ?? null,
    [source.sourceType],
  );

  return (
    <Stack gap={2}>
      <FormAutocompleteInput
        multiple={false}
        value={selectedSourceOption}
        options={options}
        onChange={(v) => {
          onChange({
            ...source,
            sourceType: v?.value as any,
          });
        }}
        label="Source"
      />
      {source.sourceType === "static" && (
        <StaticSourceConfig
          items={source.sourceOptions.items}
          onChange={(items) => {
            onChange({
              ...source,
              sourceOptions: { ...source.sourceOptions, items },
            });
          }}
        />
      )}
      {source.sourceType === "url" && (
        <UrlSourceConfig
          url={source.sourceOptions.url}
          labelProperty={source.sourceOptions.labelProperty}
          valueProperty={source.sourceOptions.valueProperty}
          mapResponse={source.sourceOptions.mapResponse}
          onChange={(value) => {
            onChange({
              ...source,
              sourceOptions: { ...source.sourceOptions, ...value },
            });
          }}

          // onChange={(items) => {
          //   onChange({
          //     ...source,
          //     sourceOptions: { ...source.sourceOptions, items },
          //   });
          // }}
        />
      )}
    </Stack>
  );
};

export default ItemsSourceConfig;
