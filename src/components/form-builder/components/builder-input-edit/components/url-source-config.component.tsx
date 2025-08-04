import { Stack } from "@mui/material";
import type { TUrlSourceOptions } from "../../../../../types";
import FormTextField from "../../../../inputs/form-text-field.component";
import FormTextArea from "../../../../inputs/form-text-area.component";

const UrlSourceConfig = ({
  url,
  labelProperty,
  mapResponse,
  valueProperty,
  onChange,
}: TUrlSourceOptions & {
  onChange: (value: Partial<TUrlSourceOptions>) => void;
}) => {
  return (
    <Stack gap={2}>
      <FormTextField
        label="URL"
        value={url}
        onChange={(v) => onChange({ url: v })}
      />
      <FormTextField
        label="Value Property"
        value={valueProperty}
        onChange={(v) => onChange({ valueProperty: v })}
      />

      <FormTextField
        label="Label Property"
        value={labelProperty}
        onChange={(v) => onChange({ labelProperty: v })}
      />
      <FormTextArea
        label="Map response"
        value={mapResponse}
        onChange={(v) => onChange({ mapResponse: v })}
      />
    </Stack>
  );
};

export default UrlSourceConfig;
