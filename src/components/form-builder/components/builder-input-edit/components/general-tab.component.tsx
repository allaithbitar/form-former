import { Stack } from "@mui/material";
import type { TFormComponent } from "../../../../../types";
import FormCheckbxInput from "../../../../inputs/form-checkbox-input.component";
import FormTextField from "../../../../inputs/form-text-field.component";
import FormAutocompleteInput from "../../../../inputs/form-autocomplete-input.component";
import { useMemo } from "react";

const GeneralTab = ({
  onChange,
  ...properties
}: {
  enLabel: string;
  arLabel: string;
  description: string;
  propertyKey: string;
  disabled: boolean;
  hidden: boolean;
  onChange: (value: Partial<Omit<TFormComponent, "type">>) => void;
}) => {
  const docProperties = useMemo(
    () => [
      {
        label: "Document Title",
        value: "Document_Title",
      },
      {
        label: "Document Name",
        value: "Document_Name",
      },
      {
        value: "Document Date",
        label: "Document_Date",
      },
    ],
    [],
  );
  const selectedProperty = useMemo(
    () => docProperties.find((p) => p.value === properties.propertyKey) ?? null,
    [docProperties, properties.propertyKey],
  );
  return (
    <Stack gap={2}>
      <FormAutocompleteInput
        label="Property"
        value={selectedProperty}
        options={docProperties}
        onChange={(v) =>
          onChange({
            ...properties,
            key: v?.value ?? "",
          })
        }
      />

      <FormTextField
        label="English label"
        value={properties.enLabel}
        onChange={(v) =>
          onChange({
            enLabel: v,
          })
        }
      />
      <FormTextField
        label="Arabic label"
        value={properties.arLabel}
        onChange={(v) =>
          onChange({
            arLabel: v,
          })
        }
      />
      <FormTextField
        label="Description"
        value={properties.description}
        onChange={(v) =>
          onChange({
            description: v,
          })
        }
      />
      {/*  <FormNumberInput
          label="columns"
          value={properties.layout.columnSize}
          onChange={(value) =>
            setproperties((prev) => ({
              ...prev,
              layout: {
                ...prev.layout,
                columnSize: Math.min(12, Math.max(1, Number(value))),
              },
            }))
          }
        /> */}
      {/* {properties.type === "text-area" && ( */}
      {/*   <FormNumberInput */}
      {/*     label="Rows" */}
      {/*     value={properties.config?.rows ?? 5} */}
      {/*     onChange={(value) => */}
      {/*       setproperties((prev) => ({ */}
      {/*         ...prev, */}
      {/*         config: { ...(prev.config as any), rows: value }, */}
      {/*       })) */}
      {/*     } */}
      {/*   /> */}
      {/* )} */}

      <FormCheckbxInput
        label="Disabled"
        value={properties.disabled ?? false}
        onChange={(value) =>
          onChange({
            disabled: value,
          })
        }
      />
      <FormCheckbxInput
        label="Hidden"
        value={properties.hidden ?? false}
        onChange={(v) =>
          onChange({
            hidden: v,
          })
        }
      />
    </Stack>
  );
};

export default GeneralTab;
