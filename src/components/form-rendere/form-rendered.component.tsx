import { useEffect, useMemo, type ReactNode } from "react";
import type {
  TAutocompleteFormComponentProps,
  TFormComponent,
} from "../../types";
import FormTextField from "../inputs/form-text-field.component";
import { Card, Stack } from "@mui/material";
import { useFormRendererStore } from "../../store/form-renderer.store";
import FormTextArea from "../inputs/form-text-area.component";
import FormNumberInput from "../inputs/form-number-input.component";
import FormDateInput from "../inputs/form-date-input-component";
import FormDateTimeInput from "../inputs/form-date-time-input.componenet";
import FormCheckbxInput from "../inputs/form-checkbox-input.component";
import FormAutocompleteInput from "../inputs/form-autocomplete-input.component";
import FormRadioGroupInput from "../inputs/form-radio-group-input.component";
import { isEmpty, isNullOrUndefined } from "../../helpers";
import { formatDate } from "date-fns";
import { DEFAULT_DATE_FORMAT } from "../../constants";
import InputOptionsLoader from "../shared/input-options-loader.component";
import { checkInputCondition } from "../../helpers/form.helpers";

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

const validateInput = (input: TFormComponent, normalizedValue: any) => {
  switch (input.type) {
    case "text-area":
    case "text-field": {
      const { maxLength, minLength, required } = input.validation ?? {};

      if (!isNullOrUndefined(required) && required && isEmpty(normalizedValue))
        return `Required`;

      if (
        !isNullOrUndefined(maxLength) &&
        (normalizedValue as string).length > maxLength
      )
        return `Max length must be ${maxLength} or shorter`;

      if (
        !isNullOrUndefined(minLength) &&
        (normalizedValue as string).length < minLength
      )
        return `Min length must be ${minLength} or longer`;
      break;
    }

    case "number": {
      const { required, maxValue, minValue } = input.validation ?? {};

      if (!isNullOrUndefined(required) && required && isEmpty(normalizedValue))
        return `Required`;

      if (
        !isNullOrUndefined(maxValue) &&
        (normalizedValue as number) > maxValue
      )
        return `Max Value must be ${maxValue} or lower`;

      if (
        !isNullOrUndefined(minValue) &&
        (normalizedValue as number) < minValue
      )
        return `Min value must be ${minValue} or higher`;
      break;
    }

    case "date":
    case "date-time": {
      const { required, maxDate, minDate } = input.validation ?? {};

      console.log({ required, maxDate, minDate, input });

      if (!isNullOrUndefined(required) && required && isEmpty(normalizedValue))
        return `Required`;

      if (
        !isNullOrUndefined(maxDate) &&
        new Date(normalizedValue).getTime() > new Date(maxDate).getTime()
      )
        return `Max Date must be ${formatDate(new Date(maxDate), DEFAULT_DATE_FORMAT)} or lower`;

      if (
        !isNullOrUndefined(minDate) &&
        new Date(normalizedValue).getTime() < new Date(minDate).getTime()
      )
        return `Min Date must be ${formatDate(new Date(minDate), DEFAULT_DATE_FORMAT)} or higher`;
      break;
    }
    case "radio-group":
    case "autocomplete": {
      const { required } = input.validation ?? {};

      if (!isNullOrUndefined(required) && required && isEmpty(normalizedValue))
        return `Required`;
    }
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
  config?: TAutocompleteFormComponentProps["config"];
};

const InputWrapper = ({
  component,
  children,
}: {
  component: TFormComponent;
  children: (value: TInputWrapperChildProps) => ReactNode;
}) => {
  const mappedValue = useFormRendererStore((state) => {
    const value = state.formState[component.id];
    return getNormalizedValue(
      value,
      component.type,
      component.type === "autocomplete" && component.config.isMulti,
    );
  });

  const onChange = useFormRendererStore((state) => state.setFormState);

  const hidden = component.hidden ?? false;
  const disabled = component.disabled ?? false;
  const required = component.validation?.required ?? false;
  const type = component.type;
  const columns = component.layout.columns;
  const label = component.enLabel;
  const helperText = component.description;
  const config =
    component.type === "autocomplete" || component.type === "radio-group"
      ? component.config
      : undefined;

  const mappedOnChange = (value: any) => {
    const key = component.id;
    const isMulti =
      (component.type === "autocomplete" && component.config.isMulti) || false;
    const normalizedValue = getNormalizedValue(value, component.type, isMulti);

    const validation = validateInput(component, normalizedValue);
    console.log(validation);

    onChange({ [key]: normalizedValue });
  };

  const errorText = useMemo(
    () => validateInput(component, mappedValue),
    [component, mappedValue],
  );

  const triggerIds = useMemo(
    () => component.conditons?.map((c) => c.when) ?? [],
    [component.conditons],
  );

  const values = useFormRendererStore((state) => state.formState);

  const normalizedValues = useMemo(
    () =>
      triggerIds.reduce(
        (acc, curr) => {
          acc[curr] = values[curr];
          return acc;
        },
        {} as Record<string, any>,
      ),
    [triggerIds, values],
  );
  const conditonsToApply = useMemo(
    () =>
      component.conditons
        ?.map((c) => {
          const conditionComponent = useFormRendererStore
            .getState()
            .getInput(c.when);
          return {
            result: checkInputCondition({
              conditionComponent: conditionComponent!,
              conditionValue: c.equalsValue,
              currentValue: normalizedValues[c.when],
              operator: c.operator,
            }),
            actions: c.actions,
          };
        })
        .filter((c) => c.result) ?? [],
    [component, normalizedValues],
  );

  const updatedProperties = useMemo(() => {
    // TODO Handle Set Value
    const updatedProperties: Partial<TInputWrapperChildProps> = {};
    conditonsToApply.forEach((c) => {
      c.actions.forEach((a) => {
        switch (a.type) {
          case "property": {
            switch (a.config.propertyKey) {
              case "label":
              case "helperText": {
                updatedProperties[a.config.propertyKey] =
                  a.config.propertyValue;
                break;
              }
              case "required":
              case "disabled":
              case "hidden": {
                updatedProperties[a.config.propertyKey] =
                  a.config.propertyValue.value;
                break;
              }
              case "config": {
                updatedProperties[a.config.propertyKey] = a.config
                  .propertyValue as any;
                break;
              }
            }
            break;
          }
        }
      });
    });
    return updatedProperties;
  }, [conditonsToApply]);

  console.log(updatedProperties);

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
    ...updatedProperties,
  });
};

const FormRenderer = ({ components }: { components: TFormComponent[] }) => {
  const initTemplate = useFormRendererStore((state) => state.initTemplate);

  useEffect(() => {
    initTemplate(components);
  }, [components, initTemplate]);

  return (
    <Card elevation={5} sx={{ m: 2, p: 2 }}>
      <Stack gap={1}>
        {components.map((c) => (
          <InputWrapper component={c} key={c.id}>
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
                    <InputOptionsLoader componentConfig={config}>
                      {({ options }) => {
                        return (
                          <FormRadioGroupInput
                            options={options}
                            {...sharedProps}
                          />
                        );
                      }}
                    </InputOptionsLoader>
                  );

                case "autocomplete":
                  return (
                    <InputOptionsLoader componentConfig={config}>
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

                default: {
                  Field = () => <div>Unhandled</div>;
                }
              }
              return <Field {...sharedProps} />;
            }}
          </InputWrapper>
        ))}
      </Stack>
    </Card>
  );
};

export default FormRenderer;
