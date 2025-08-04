import { useDroppable } from "@dnd-kit/core";
import { Card, IconButton, Stack } from "@mui/material";
import type { TFormComponent } from "../../../types";
import FormTextField from "../../inputs/form-text-field.component";
import FormTextArea from "../../inputs/form-text-area.component";
import FormNumberInput from "../../inputs/form-number-input.component";
import FormDateInput from "../../inputs/form-date-input-component";
import FormDateTimeInput from "../../inputs/form-date-time-input.componenet";
import FormCheckbxInput from "../../inputs/form-checkbox-input.component";
import FormRadioGroupInput from "../../inputs/form-radio-group-input.component";
import FormSelectInput from "../../inputs/from-select-input.component";
import FormAutocompleteInput from "../../inputs/form-autocomplete-input.component";
import { DeleteOutline, Edit } from "@mui/icons-material";
import type { PropsWithChildren } from "react";
import { useFormBuilderStore } from "../../../store/form-builder.store";

const InputContainer = ({
  children,
  component,
}: PropsWithChildren<{
  component: TFormComponent;
}>) => {
  const deleteTemplateComponent = useFormBuilderStore(
    (state) => state.deleteTemplateComponent,
  );

  const setTemplateComponentToEdit = useFormBuilderStore(
    (state) => state.setTemplateComponentToEdit,
  );

  return (
    <Card
      sx={{
        p: 1,
        display: "grid",
        gridTemplateColumns: `repeat(12,1fr)`,
        position: "relative",
        pt: 8,
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        gap={1}
        sx={{
          width: "100%",
          gridColumn: `1 / ${component.layout.columns + 1}`,
        }}
      >
        <Stack
          direction="row"
          sx={{
            position: "absolute",
            right: 5,
            top: 5,
          }}
        >
          <IconButton
            size="small"
            color="info"
            onClick={() => setTemplateComponentToEdit(component)}
          >
            <Edit />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            onClick={() => deleteTemplateComponent(component)}
          >
            <DeleteOutline />
          </IconButton>
        </Stack>
        {children}
      </Stack>
    </Card>
  );
};

const BuilderFormArea = () => {
  const templateComponents = useFormBuilderStore(
    (state) => state.templateComponents,
  );
  const { setNodeRef, over } = useDroppable({ id: "inputs-drop-zone" });
  return (
    <Card
      sx={{
        width: "100%",
        m: 2,
      }}
    >
      <Stack
        ref={setNodeRef}
        sx={{
          gap: 1,
          p: 2,
          minHeight: 300,
          paddingBottom: 50,
          width: "100% ",
          borderWidth: 2,
          borderColor: "transparent",
          borderStyle: "dashed",
          ...(over && {
            borderColor: (theme) => theme.palette.success.light,
          }),
        }}
      >
        {templateComponents.map((c) => {
          let InputToRender = null;
          if (c.type === "text-field") {
            InputToRender = (
              <FormTextField
                key={c.id}
                label={c.enLabel}
                helperText={c.description}
                required={c.validation?.required}
              />
            );
          }

          if (c.type === "text-area") {
            InputToRender = (
              <FormTextArea
                key={c.id}
                label={c.enLabel}
                helperText={c.description}
                rows={c.config?.rows}
                required={c.validation?.required}
              />
            );
          }

          if (c.type === "number") {
            InputToRender = (
              <FormNumberInput
                key={c.id}
                label={c.enLabel}
                helperText={c.description}
                required={c.validation?.required}
              />
            );
          }

          if (c.type === "date") {
            InputToRender = (
              <FormDateInput
                key={c.id}
                label={c.enLabel}
                helperText={c.description}
                required={c.validation?.required}
                maxDate={
                  c.validation?.maxDate
                    ? new Date(c.validation.maxDate)
                    : undefined
                }
                minDate={
                  c.validation?.minDate
                    ? new Date(c.validation.minDate)
                    : undefined
                }
              />
            );
          }
          if (c.type === "date-time") {
            InputToRender = (
              <FormDateTimeInput
                key={c.id}
                label={c.enLabel}
                helperText={c.description}
                required={c.validation?.required}
                maxDate={
                  c.validation?.maxDate
                    ? new Date(c.validation.maxDate)
                    : undefined
                }
                minDate={
                  c.validation?.minDate
                    ? new Date(c.validation.minDate)
                    : undefined
                }
              />
            );
          }
          if (c.type === "checkbox") {
            InputToRender = (
              <FormCheckbxInput
                key={c.id}
                label={c.enLabel}
                helperText={c.description}
              />
            );
          }
          if (c.type === "radio-group") {
            InputToRender = (
              <FormRadioGroupInput
                key={c.id}
                label={c.enLabel}
                helperText={c.description}
                options={c.config?.sourceOptions.items}
                required={c.validation.required}
              />
            );
          }
          if (c.type === "select") {
            InputToRender = (
              <FormSelectInput
                key={c.id}
                label={c.enLabel}
                helperText={c.description}
                options={c.config.sourceOptions.items}
                required={c.validation.required}
              />
            );
          }
          if (c.type === "autocomplete") {
            InputToRender = (
              <FormAutocompleteInput
                key={c.id}
                label={c.enLabel}
                options={c.config.sourceOptions.items}
                textFieldProps={{ helperText: c.description }}
                multiple={c.config.isMulti as any}
                value={null}
                onChange={() => {}}
              />
            );
          }
          return <InputContainer component={c}>{InputToRender}</InputContainer>;
        })}
      </Stack>
    </Card>
  );
};

export default BuilderFormArea;
