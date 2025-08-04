import type { OPERATORS } from "./constants";

export type TListItem<T = string, V = string> = {
  label: T;
  value: V;
};

export type TSharedFormComponentProps<T> = {
  label?: string;
  helperText?: string;
  value?: T;
  errorText?: string;
  onChange?: (value: T) => void;
};

export type TSharedFormComponentValidation = {
  required?: boolean;
};

export type ITextFormComponentValidation = {
  minLength?: number;
  maxLength?: number;
};

export type TNumberFormComponentValidation = {
  minValue?: number;
  maxValue?: number;
};

export type TDateFormComponentValidation = {
  maxDate?: string;
  minDate?: string;
};

export type TStaticSourceOptions = {
  items: TListItem[];
};

export type TLookupSourceOptions = {
  lookupId: string;
};

export type TUrlSourceOptions = {
  url: string;
  mapResponse: string;
  labelProperty: string;
  valueProperty: string;
};

export type TSourceConfig =
  | {
      sourceType: "static";
      sourceOptions: TStaticSourceOptions;
    }
  | {
      sourceType: "lookup";
      sourceOptions: TLookupSourceOptions;
    }
  | {
      sourceType: "url";
      sourceOptions: TUrlSourceOptions;
    };

export type TAutocompleteFormComponentProps = {
  type: "autocomplete";
  config: { isMulti: boolean } & TSourceConfig;
  validation?: TSharedFormComponentValidation;
};

export type ITextFormComponentProps = {
  type: "text-field";
  validation?: TSharedFormComponentValidation & ITextFormComponentValidation;
};

export type ITextAreaFormComponentProps = {
  type: "text-area";
  validation?: TSharedFormComponentValidation & ITextFormComponentValidation;
  config?: {
    rows?: number;
  };
};

export type TNumberFormComponentProps = {
  type: "number";
  validation?: TSharedFormComponentValidation & TNumberFormComponentValidation;
};

export type TDateFormComponentProps = {
  type: "date";
  validation?: TSharedFormComponentValidation & TDateFormComponentValidation;
};

export type TDateTimeFormComponentProps = {
  type: "date-time";
  validation?: TSharedFormComponentValidation & TDateFormComponentValidation;
};

export type TRadioGroupFormComponentProps = {
  type: "radio-group";
  validation: TSharedFormComponentValidation;
  config?: TAutocompleteFormComponentProps["config"];
};

export type TSelectFormComponentProps = {
  type: "select";
  validation: TSharedFormComponentValidation;
  config: Omit<TAutocompleteFormComponentProps["config"], "isMulti">;
};

export type TFormComponent = {
  id: string;
  key: string;
  enLabel: string;
  arLabel: string;
  description: string;
  layout: {
    columns: number;
  };
  disabled?: boolean;
  hidden?: boolean;
  conditons?: TCondition[];
  validation?: TSharedFormComponentValidation;
} & (
  | ITextFormComponentProps
  | ITextAreaFormComponentProps
  | TNumberFormComponentProps
  | TDateFormComponentProps
  | TDateTimeFormComponentProps
  | TRadioGroupFormComponentProps
  | {
      type: "checkbox";
    }
  | TSelectFormComponentProps
  | TAutocompleteFormComponentProps
);

export type TConditionalActionType = "property" | "value";

export type TPropertyConditionAction = {
  type: "property";
  config:
    | {
        propertyKey: "label" | "helperText";
        propertyValue: string;
        // propertyType: "text-field" | "text-area";
      }
    | {
        propertyKey: "required" | "hidden" | "disabled";
        propertyValue: TListItem<string, boolean>;
        // propertyType: "checkbox";
      }
    | {
        propertyKey: "config";
        propertyValue: TSourceConfig;
        // propertyType: "checkbox";
      };
};

export type TValueConditionAction = {
  type: "value";
  config: {
    newValue: string | number | TListItem<string, string | boolean>;
  };
};

export type TConditionAction = TPropertyConditionAction | TValueConditionAction;
export type TConditionalActionProperty =
  TPropertyConditionAction["config"]["propertyKey"];

export type TCondition = {
  id: string;
  when: string;
  operator: keyof typeof OPERATORS;
  equalsValue: string | number | TListItem;
  actions: TConditionAction[];
};
