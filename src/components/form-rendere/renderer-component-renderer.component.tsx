import type {
  TAutocompleteFormComponentProps,
  TButtonFormComponent,
  TColumnsFormComponentProps,
  TFormComponent,
  TRadioGroupFormComponentProps,
} from "../../types";
import { useFormRendererStore } from "../../store/form-renderer.store";
import { memo, type ReactNode } from "react";
import FormTextField from "../inputs/form-text-field.component";
import FormTextArea from "../inputs/form-text-area.component";
import FormNumberInput from "../inputs/form-number-input.component";
import FormDateTimeInput from "../inputs/form-date-time-input.componenet";
import FormCheckbxInput from "../inputs/form-checkbox-input.component";
import FormDateInput from "../inputs/form-date-input-component";
import InputOptionsLoader from "../shared/input-options-loader.component";
import FormRadioGroupInput from "../inputs/form-radio-group-input.component";
import FormAutocompleteInput from "../inputs/form-autocomplete-input.component";
import FormColumnsLayout from "../layout-components/form-columns-layout.component";
import FormButtonInput from "../inputs/form-button-input.component";

const getNormalizedValue = (
  value: any,
  type: TFormComponent["type"],
  isMulti: boolean,
) => {
  switch (type) {
    case "text-field":
    case "text-area":
    case "date":
    case "date-time": {
      if (!value) return "";
      return String(value);
    }
    case "checkbox": {
      return Boolean(value);
    }
    case "radio-group": {
      return value ?? null;
    }

    case "autocomplete": {
      const isValueArray = Array.isArray(value);
      if (isMulti) {
        if (!value) return [];
        return isValueArray ? value : [];
      } else {
        if (isValueArray) return value[0] ?? null;
        return value ?? null;
      }
    }
    default:
      return value;
  }
};

type TInputWrapperChildProps = {
  hidden: boolean;
  required: boolean;
  type: TFormComponent["type"];
  columns: number;
  label: string;
  disabled?: boolean;
  helperText: string;
  mappedOnChange: (value: any) => void;
  mappedValue: any;
  errorText?: string;
  config?:
    | TAutocompleteFormComponentProps["config"]
    | TButtonFormComponent["config"];
  childs?: TColumnsFormComponentProps["config"]["childs"];
};

const InputWrapper = ({
  id,
  children,
}: {
  id: string;
  children: (value: TInputWrapperChildProps) => ReactNode;
}) => {
  const component = useFormRendererStore(
    (state) => state.componentsDictionary[id],
  );

  const mappedValue = useFormRendererStore((state) => {
    const value = state.formState[component.id];
    return getNormalizedValue(
      value,
      component.type,
      component.type === "autocomplete" && component.config.isMulti,
    );
  });

  const setInputValue = useFormRendererStore((state) => state.setInputValue);

  const hidden = component.hidden ?? false;
  const disabled = component.disabled ?? false;
  const required = component.validation?.required ?? false;
  const type = component.type;
  const columns = component.layout.columns;
  const label = component.enLabel;
  const helperText = component.description;

  const config =
    component.type === "autocomplete" ||
    component.type === "radio-group" ||
    component.type === "button"
      ? component.config
      : undefined;

  const childs =
    component.type === "columns" ? component.config.childs : undefined;

  const mappedOnChange = (value: any) => {
    const key = component.id;
    const isMulti =
      (component.type === "autocomplete" && component.config.isMulti) || false;
    const normalizedValue = getNormalizedValue(value, component.type, isMulti);

    setInputValue(key, normalizedValue);
  };

  const errorText = useFormRendererStore((state) => state.formErrors[id]);
  // const triggerIds = useMemo(
  //   () => component.conditons?.map((c) => c.when) ?? [],
  //   [component.conditons],
  // );

  // const values = useFormRendererStore((state) => state.formState);

  // const normalizedValues = useMemo(
  //   () =>
  //     triggerIds.reduce(
  //       (acc, curr) => {
  //         acc[curr] = values[curr];
  //         return acc;
  //       },
  //       {} as Record<string, any>,
  //     ),
  //   [triggerIds, values],
  // );
  //
  // const conditonsToApply = useMemo(
  //   () =>
  //     component.conditons
  //       ?.map((c) => {
  //         const conditionComponent = useFormRendererStore
  //           .getState()
  //           .getInput(c.when);
  //         return {
  //           result: checkInputCondition({
  //             conditionComponent: conditionComponent!,
  //             conditionValue: c.equalsValue,
  //             currentValue: normalizedValues[c.when],
  //             operator: c.operator,
  //           }),
  //           actions: c.actions,
  //         };
  //       })
  //       .filter((c) => c.result) ?? [],
  //   [component, normalizedValues],
  // );

  // const updatedProperties = useMemo(() => {
  //   // TODO Handle Set Value
  //   const updatedProperties: Partial<TInputWrapperChildProps> = {};
  //   conditonsToApply.forEach((c) => {
  //     c.actions.forEach((a) => {
  //       switch (a.type) {
  //         case "property": {
  //           switch (a.config.propertyKey) {
  //             case "label":
  //             case "helperText": {
  //               updatedProperties[a.config.propertyKey] =
  //                 a.config.propertyValue;
  //               break;
  //             }
  //             case "required":
  //             case "disabled":
  //             case "hidden": {
  //               updatedProperties[a.config.propertyKey] =
  //                 a.config.propertyValue.value;
  //               break;
  //             }
  //             case "config": {
  //               updatedProperties[a.config.propertyKey] = a.config
  //                 .propertyValue as any;
  //               break;
  //             }
  //           }
  //           break;
  //         }
  //       }
  //     });
  //   });
  //   return updatedProperties;
  // }, [conditonsToApply]);

  return children({
    hidden,
    required,
    type,
    columns,
    helperText,
    label,
    mappedOnChange,
    mappedValue,
    errorText,
    disabled,
    config,
    childs,
    // ...updatedProperties,
  });
};

const RendererComponentRenderer = ({ id }: { id: string }) => {
  const handleSubmit = useFormRendererStore((state) => state.handleSubmit);
  return (
    <InputWrapper id={id}>
      {({
        hidden,
        required,
        type,
        // columns,
        errorText,
        helperText,
        label,
        mappedValue,
        mappedOnChange,
        // columns,
        disabled,
        config,
        childs,
      }) => {
        const sharedProps = {
          label,
          required,
          hidden,
          helperText,
          value: mappedValue,
          onChange: mappedOnChange,
          errorText,
          disabled,
        };

        let Field: any = null;
        switch (type) {
          case "text-field":
            Field = FormTextField;
            break;
          case "text-area":
            Field = FormTextArea;
            break;
          case "number":
            Field = FormNumberInput;
            break;
          case "date":
            Field = FormDateInput;
            break;
          case "date-time":
            Field = FormDateTimeInput;
            break;
          case "checkbox":
            Field = FormCheckbxInput;
            break;
          case "radio-group":
            return (
              <InputOptionsLoader
                componentConfig={
                  config as TRadioGroupFormComponentProps["config"]
                }
              >
                {({ options }) => {
                  return (
                    <FormRadioGroupInput options={options} {...sharedProps} />
                  );
                }}
              </InputOptionsLoader>
            );

          case "autocomplete":
            return (
              <InputOptionsLoader
                componentConfig={
                  config as TAutocompleteFormComponentProps["config"]
                }
              >
                {({ options, isMulti }) => {
                  return (
                    <FormAutocompleteInput
                      multiple={isMulti}
                      options={options}
                      {...sharedProps}
                    />
                  );
                }}
              </InputOptionsLoader>
            );

          case "columns":
            return <FormColumnsLayout config={{ childs: childs! }} />;

          case "button":
            return (
              <FormButtonInput
                label={label}
                onClick={() => {
                  if (
                    (config as TButtonFormComponent["config"]).buttonType ===
                    "submit"
                  ) {
                    handleSubmit();
                  }
                }}
              />
            );

          default: {
            Field = () => <div>Unhandled</div>;
          }
        }
        return <Field {...sharedProps} />;
      }}
    </InputWrapper>
  );
};

export default memo(RendererComponentRenderer);
