import { useMemo } from "react";
import { useFormBuilderStore } from "../../../../../store/form-builder.store";
import FormSelectInput from "../../../../inputs/from-select-input.component";
import { Button, Divider, IconButton, Stack, Typography } from "@mui/material";
import {
  NUMBER_OPERATORS,
  OPERATORS,
  STRING_OPERATORS,
} from "../../../../../constants";
import type {
  TCondition,
  TConditionAction,
  TConditionalActionProperty,
  TFormComponent,
  TListItem,
  TPropertyConditionAction,
  TValueConditionAction,
} from "../../../../../types";
import FormTextField from "../../../../inputs/form-text-field.component";
import FormTextArea from "../../../../inputs/form-text-area.component";
import FormNumberInput from "../../../../inputs/form-number-input.component";
import FormDateInput from "../../../../inputs/form-date-input-component";
import FormDateTimeInput from "../../../../inputs/form-date-time-input.componenet";
import FormAutocompleteInput from "../../../../inputs/form-autocomplete-input.component";
import InputOptionsLoader from "../../../../shared/input-options-loader.component";
import ItemsSourceConfig from "./items-source-config.component";
import { DeleteOutlined } from "@mui/icons-material";

function InputRenderer({
  value,
  onChange,
  targetInput,
}: {
  value: any;
  onChange: (value: any) => void;
  targetInput: TFormComponent;
}) {
  const label = "Value";
  switch (targetInput.type) {
    case "text-field": {
      return (
        <FormTextField
          label={label}
          value={value as string}
          onChange={(v) => onChange(v)}
        />
      );
    }
    case "text-area": {
      return (
        <FormTextArea
          label={label}
          value={value as string}
          onChange={(v) => onChange(v)}
        />
      );
    }
    case "number": {
      return (
        <FormNumberInput
          label={label}
          value={value as number}
          onChange={(v) => onChange(v)}
        />
      );
    }
    case "date": {
      return (
        <FormDateInput
          label={label}
          value={value as string}
          onChange={(v) => onChange(v)}
        />
      );
    }
    case "date-time": {
      return (
        <FormDateTimeInput
          label={label}
          value={value as string}
          onChange={(v) => onChange(v)}
        />
      );
    }
    // case "checkbox": {
    //   const checkboxOptions = [
    //     {
    //       label: "True",
    //       value: true,
    //     },
    //     {
    //       label: "False",
    //       value: false,
    //     },
    //   ];
    //
    //   const checkboxValue = typeof value !== "object" ? null : value;
    //
    //   return (
    //     <FormAutocompleteInput
    //       multiple={false}
    //       label={label}
    //       value={checkboxValue as TListItem}
    //       onChange={(v) => onChange(v)}
    //       options={checkboxOptions}
    //     />
    //   );
    // }
    case "autocomplete":
    case "radio-group": {
      const val = typeof value === "string" ? null : value;

      return (
        <InputOptionsLoader componentConfig={targetInput.config}>
          {({ options, isMulti }) => (
            <FormAutocompleteInput
              multiple={isMulti}
              label={label}
              value={val as TListItem}
              onChange={(v: any) => onChange(v)}
              options={options}
            />
          )}
        </InputOptionsLoader>
      );
    }
  }
}

const PropertyAction = ({
  action,
  targetInput,
  onChange,
}: {
  action: TPropertyConditionAction;
  targetInput: TFormComponent;
  onChange: (value: TPropertyConditionAction["config"]) => void;
}) => {
  const propertyActionOptions = useMemo(
    (): {
      label: string;
      value: TConditionalActionProperty;
      hidden?: boolean;
    }[] => [
      {
        label: "Label",
        value: "label",
      },
      {
        label: "Description",
        value: "helperText",
      },
      {
        label: "Required",
        value: "required",
      },
      {
        label: "Hidden",
        value: "hidden",
      },
      {
        label: "Disabled",
        value: "disabled",
      },
      {
        label: "Config",
        value: "config",
        hidden: !["autocomplete", "radio-group"].includes(targetInput.type),
      },
    ],
    [targetInput.type],
  );

  const selectedProperty = useMemo(
    () =>
      propertyActionOptions.find(
        (p) => p.value === action.config.propertyKey,
      ) ?? null,
    [action.config.propertyKey, propertyActionOptions],
  );

  return (
    <Stack gap={1}>
      <FormAutocompleteInput
        label="Property"
        value={selectedProperty ?? null}
        onChange={(v) =>
          onChange({
            ...action.config,
            propertyKey: (v?.value ?? "") as any,
            propertyValue:
              v?.value === "config"
                ? {
                    sourceType: "static",
                    sourceOptions: { items: [] },
                  }
                : ("" as any),
          })
        }
        options={propertyActionOptions.filter((p) => !p.hidden)}
      />

      {action.config.propertyKey === "label" && (
        <FormTextField
          label="Value"
          value={action.config.propertyValue as string}
          onChange={(v) =>
            onChange({ ...action.config, propertyValue: v as any })
          }
        />
      )}

      {action.config.propertyKey === "helperText" && (
        <FormTextArea
          label="Value"
          value={action.config.propertyValue as string}
          onChange={(v) =>
            onChange({ ...action.config, propertyValue: v as any })
          }
        />
      )}
      {["required", "hidden", "disabled"].includes(action.config.propertyKey) &&
        action.config.propertyKey !== "config" && (
          <FormAutocompleteInput
            multiple={false}
            label="Value"
            value={
              typeof action.config.propertyValue === "string"
                ? null
                : action.config.propertyValue
            }
            onChange={(v) =>
              onChange({ ...action.config, propertyValue: v ?? ("" as any) })
            }
            options={[
              { label: "True", value: true },
              { label: "False", value: false },
            ]}
          />
        )}

      {action.config.propertyKey === "config" && (
        <ItemsSourceConfig
          source={action.config.propertyValue}
          onChange={(sourceConfig) =>
            onChange({ ...action.config, propertyValue: sourceConfig as any })
          }
        />
      )}
    </Stack>
  );
};

const ValueAction = ({
  action,
  onChange,
  targetInput,
}: {
  action: TValueConditionAction;
  onChange: (value: TValueConditionAction["config"]) => void;
  targetInput: TFormComponent;
}) => {
  const label = "To";
  switch (targetInput.type) {
    case "text-field":
      return (
        <FormTextField
          label={label}
          value={action.config.newValue as string}
          onChange={(v) => onChange({ newValue: v })}
        />
      );
    case "text-area":
      return (
        <FormTextArea
          label={label}
          value={action.config.newValue as string}
          onChange={(v) => onChange({ newValue: v })}
        />
      );
    case "number":
      return (
        <FormNumberInput
          label={label}
          value={action.config.newValue as number}
          onChange={(v) => onChange({ newValue: v })}
        />
      );
    case "date":
      return (
        <FormDateInput
          label={label}
          value={action.config.newValue as string}
          onChange={(v) => onChange({ newValue: v })}
        />
      );
    case "date-time":
      return (
        <FormDateTimeInput
          label={label}
          value={action.config.newValue as string}
          onChange={(v) => onChange({ newValue: v })}
        />
      );
    case "checkbox": {
      const value =
        typeof action.config.newValue !== "object"
          ? null
          : (action.config.newValue as TListItem<string, boolean>);

      const options = [
        { label: "True", value: true },
        { label: "False", value: false },
      ];
      return (
        <FormAutocompleteInput
          label={label}
          value={value}
          onChange={(v) => onChange({ newValue: v ?? "" })}
          options={options}
        />
      );
    }

    case "radio-group":
    case "autocomplete": {
      //   const radioGroupOptions = (targetInput as TRadioGroupFormComponentProps)
      //     .config?.sourceOptions.items;
      //
      const value =
        typeof action.config.newValue !== "object"
          ? null
          : (action.config.newValue as TListItem<string, string>);
      //
      //   const autocompleteValue =
      //     typeof action.config.newValue !== "object"
      //       ? null
      //       : (action.config.newValue as TListItem<string, string>);
      //
      //   const autocompleteOptions = (
      //     targetInput as TAutocompleteFormComponentProps
      //   ).config?.sourceOptions.items;
      //
      //   let value: any;
      //
      //   let options: TListItem<string, any>[] = [];
      //
      //   if (targetInput.type === "checkbox") {
      //     value = checkboxValue;
      //     options = checkboxOptions;
      //   } else if (targetInput.type === "radio-group") {
      //     value = radioGroupValue;
      //     options = radioGroupOptions ?? [];
      //   } else {
      //     value = autocompleteValue;
      //     options = autocompleteOptions;
      //   }

      return (
        <InputOptionsLoader componentConfig={targetInput.config}>
          {({ options, isMulti }) => {
            {
              console.log(options, targetInput.config);
            }
            return (
              <FormAutocompleteInput
                multiple={isMulti}
                label={label}
                value={value}
                onChange={(v: any) => onChange({ newValue: v })}
                options={options}
              />
            );
          }}
        </InputOptionsLoader>
      );
    }
  }

  return null;
};

const ConditionAction = ({
  action,
  onChange,
  targetInput,
  onDelete,
}: {
  action: TConditionAction;
  onChange: (value: TConditionAction) => void;
  targetInput: TFormComponent;
  onDelete: () => void;
}) => {
  const actionOptions = useMemo(
    () => [
      {
        label: "Property",
        value: "property",
      },
      {
        label: "Value",
        value: "value",
      },
      // {
      //   label: "List Items",
      //   value: "list_items",
      // },
    ],
    [],
  );

  const selectedAction = useMemo(
    () => actionOptions.find((a) => a.value === action.type),
    [action.type, actionOptions],
  );

  return (
    <Stack gap={2}>
      <FormSelectInput
        label="Change"
        value={selectedAction}
        onChange={(v) =>
          onChange({
            ...action,
            type: v?.value ?? ("" as any),
            config: {} as any,
          })
        }
        options={actionOptions}
      />

      {action.type === "property" && (
        <PropertyAction
          action={action}
          onChange={(v) => onChange({ ...action, config: v })}
          targetInput={targetInput}
        />
      )}

      {action.type === "value" && (
        <ValueAction
          action={action}
          onChange={(v) => onChange({ ...action, config: v })}
          targetInput={targetInput}
        />
      )}
      {/* TODO handle Delete Action */}
      <Button
        color="error"
        startIcon={<DeleteOutlined />}
        variant="outlined"
        onClick={onDelete}
      >
        Delete
      </Button>

      <Divider flexItem />
    </Stack>
  );
};

const InputConditionValue = ({
  selectedInput,
  equalsValue,
  onChange,
}: {
  selectedInput: TFormComponent;
  equalsValue: TCondition["equalsValue"];
  onChange: (value: TCondition["equalsValue"]) => void;
}) => {
  return (
    <InputRenderer
      value={equalsValue}
      onChange={onChange}
      targetInput={selectedInput}
      // type={selectedInput.type as any}
      // {...((selectedInput.type === "autocomplete" ||
      //   selectedInput.type === "radio-group") && { options: [] })}
    />
  );
};

const InputCondition = ({
  condition,
  onChange,
  onAddAction,
  currentInput,
}: {
  condition: TCondition;
  onChange: (value: TCondition) => void;
  onAddAction: () => void;
  currentInput: TFormComponent;
}) => {
  const searchTemplateComponents = useFormBuilderStore(
    (state) => state.searchTemplateComponents,
  );

  const inputComponents = useMemo(
    () => searchTemplateComponents((c) => !c.isLayoutComponent),
    [searchTemplateComponents],
  );

  const componentsOptions = useMemo(
    () =>
      inputComponents.map((c) => ({
        label: `${c.enLabel} - ${c.arLabel}`,
        value: `${c.id}`,
      })),
    [inputComponents],
  );

  const selectedInputOption = useMemo(
    () => componentsOptions.find((c) => c.value === condition.when) ?? null,
    [componentsOptions, condition.when],
  );

  const selectedInput = useMemo(
    () =>
      inputComponents.find((c) => c.id === selectedInputOption?.value) ?? null,
    [selectedInputOption?.value, inputComponents],
  );

  const operatorsOptions = useMemo((): TListItem<
    string,
    keyof typeof OPERATORS
  >[] => {
    const targetComponent =
      inputComponents.find((c) => c.id === selectedInputOption?.value) ?? null;
    if (!targetComponent) return [];
    switch (targetComponent.type) {
      case "text-field":
      case "text-area": {
        return Object.entries(STRING_OPERATORS).map(([label, value]) => ({
          label,
          value,
        }));
      }
      case "number":
      case "date":
      case "date-time": {
        return Object.entries(NUMBER_OPERATORS).map(([label, value]) => ({
          label,
          value,
        }));
      }
      case "checkbox": {
        return Object.entries({
          IsEqualTo: OPERATORS.IsEqualTo,
          NotEqualTo: OPERATORS.NotEqualTo,
        }).map(([label, value]) => ({
          label,
          value,
        }));
      }
      case "radio-group":
      case "autocomplete": {
        return Object.entries({
          IsEqualTo: OPERATORS.IsEqualTo,
          NotEqualTo: OPERATORS.NotEqualTo,
          IsEmpty: OPERATORS.IsEmpty,
          NotIsEmpty: OPERATORS.NotIsEmpty,
        }).map(([label, value]) => ({
          label,
          value,
        }));
      }
    }
    return [];
  }, [selectedInputOption?.value, inputComponents]);

  const selectedOperator = useMemo(
    () => operatorsOptions.find((o) => o.value === condition.operator) ?? null,
    [condition.operator, operatorsOptions],
  );

  const handleActionChange = (index: number, action: TConditionAction) => {
    const clone = structuredClone(condition.actions);
    clone[index] = action;
    onChange({ ...condition, actions: clone });
  };

  const handleDeleteAction = (index: number) => {
    const clone = structuredClone(condition.actions);
    clone.splice(index, 1);
    onChange({ ...condition, actions: clone });
  };

  return (
    <Stack
      sx={{
        p: 2,
        border: (theme) => `solid 1px ${theme.palette.grey[300]}`,
        borderRadius: (theme) => `${theme.shape.borderRadius}px`,
      }}
    >
      <Stack gap={3}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Typography variant="h5">Condition</Typography>
          {/* TODO handle Delete Condition */}
          <IconButton color="error">
            <DeleteOutlined />
          </IconButton>
        </Stack>
        <FormSelectInput
          label="When"
          options={componentsOptions}
          value={selectedInputOption}
          onChange={(v) => {
            onChange({
              ...condition,
              when: v?.value ?? "",
              operator: "" as keyof typeof OPERATORS,
              equalsValue: "",
              actions: [],
            });
          }}
        />
        <FormAutocompleteInput
          label="Operator"
          value={selectedOperator}
          onChange={(v) =>
            onChange({
              ...condition,
              operator: v?.value ?? ("" as keyof typeof OPERATORS),
            })
          }
          options={operatorsOptions}
        />

        {selectedInput &&
          selectedOperator &&
          ![OPERATORS.IsEmpty, OPERATORS.NotIsEmpty].includes(
            condition.operator as any,
          ) && (
            <InputConditionValue
              selectedInput={selectedInput}
              equalsValue={condition.equalsValue}
              onChange={(value) =>
                onChange({ ...condition, equalsValue: value })
              }
            />
          )}

        <Typography variant="h6">Actions</Typography>
        {selectedInput &&
          condition.actions.map((a, i) => (
            <ConditionAction
              action={a}
              onChange={(v) => handleActionChange(i, v)}
              targetInput={currentInput}
              onDelete={() => handleDeleteAction(i)}
            />
          ))}

        <Button variant="outlined" onClick={onAddAction}>
          Add action
        </Button>
      </Stack>
    </Stack>
  );
};
const ConditionalTab = ({
  conditions,
  onChange,
  currentInput,
}: {
  onChange: (conditions: TCondition[]) => void;
  conditions: TCondition[];
  currentInput: TFormComponent;
}) => {
  // const [conditions, setConditions] = useState<TCondition[]>([]);

  const handleConditionChange = (index: number, condition: TCondition) => {
    const clone = structuredClone(conditions);
    clone[index] = condition;
    onChange(clone);
  };

  const handleAddCondition = () => {
    onChange([
      ...conditions,
      {
        id: Date.now().toString(),
        actions: [],
        operator: "" as any,
        when: "",
        equalsValue: "",
      },
    ]);
  };

  const handleAddAction = (index: number) => {
    const clone = structuredClone(conditions);
    clone[index].actions.push({ type: "property", config: {} as any });
    onChange(clone);
  };
  return (
    <Stack gap={3}>
      {conditions.map((c, i) => (
        <InputCondition
          currentInput={currentInput}
          condition={c}
          onChange={(v) => handleConditionChange(i, v)}
          onAddAction={() => handleAddAction(i)}
        />
      ))}
      <Button variant="outlined" onClick={handleAddCondition}>
        Add Condition
      </Button>
    </Stack>
  );
};

export default ConditionalTab;
