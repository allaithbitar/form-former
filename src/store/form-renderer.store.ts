import { create } from "zustand";
import type { TCondition, TFormComponent } from "../types";
import {
  checkInputCondition,
  searchComponentsRecursive,
  validateInput,
} from "../helpers/form.helpers";

export const useFormRendererStore = create<{
  templateComponents: TFormComponent[];
  formState: Record<string, any>;
  formErrors: Record<string, string>;
  componentsDictionary: Record<string, TFormComponent>;
  componentsDictionaryOriginal: Record<string, TFormComponent>;
  setFormState: (value: Record<string, any>) => void;
  setInputValue: (id: string, value: any) => void;
  setFormErrors: (value: Record<string, any>) => void;
  initTemplate: (components: TFormComponent[]) => void;
  getInputValue: (id: string) => any;
  getInputValues: (id: string[]) => any[];
  getInput: (id: string) => TFormComponent | null;
  handleSubmit: () => void | Record<string, any>;
  conditionTriggers: Record<
    string,
    (TCondition & { setterComponentId: string })[]
  >;
}>((set, get, store) => ({
  formErrors: {},
  templateComponents: [],
  conditionTriggers: {},
  componentsDictionary: {},
  componentsDictionaryOriginal: {},
  formState: {},
  initTemplate: (components) => {
    const inputComponentTypes = [
      "text-area",
      "text-field",
      "date",
      "date-time",
      "checkbox",
      "radio-group",
      "autocomplete",
    ];

    const inputComponents = searchComponentsRecursive(components, (c) =>
      inputComponentTypes.includes(c.type),
    );

    const _componentsDictionary: Record<string, TFormComponent> =
      searchComponentsRecursive(components, () => true).reduce(
        (acc, curr) => {
          acc[curr.id] = curr;
          return acc;
        },
        {} as Record<string, TFormComponent>,
      );

    const _initState = inputComponents.reduce(
      (acc, curr) => {
        let value;
        switch (curr.type) {
          case "text-field":
          case "text-area":
          case "date":
          case "date-time":
          case "number": {
            value = "";
            break;
          }
          case "checkbox": {
            value = false;
            break;
          }

          case "radio-group": {
            value = null;
            break;
          }

          case "autocomplete": {
            if (curr.config.isMulti) {
              value = [];
            } else {
              value = null;
            }
            break;
          }
        }
        acc[curr.id] = value;
        return acc;
      },
      {} as Record<string, any>,
    );

    const _condtionTriggers: Record<
      string,
      (TCondition & { setterComponentId: string })[]
    > = {};

    inputComponents.forEach((c) => {
      if (c.conditons?.length) {
        c.conditons.forEach((cc) => {
          if (_condtionTriggers[cc.when]) {
            _condtionTriggers[cc.when].push({ ...cc, setterComponentId: c.id });
          } else {
            _condtionTriggers[cc.when] = [{ ...cc, setterComponentId: c.id }];
          }
        });
      }
    });

    return set({
      formState: _initState,
      templateComponents: components,
      conditionTriggers: _condtionTriggers,
      componentsDictionary: _componentsDictionary,
      componentsDictionaryOriginal: structuredClone(_componentsDictionary),
    });
  },
  setFormState: (value) => {
    return set((state) => ({ formState: { ...state.formState, ...value } }));
  },
  setFormErrors: (value) => set({ formErrors: value }),
  getInputValue: (id) => get().formState[id],
  setInputValue: (id, value) =>
    set((state) => {
      const updatedValue = { ...state.formState, [id]: value };
      const conditionTriggers = state.conditionTriggers;
      const componentsDictionary = state.componentsDictionary;
      const componentsDictionaryOrigianl = state.componentsDictionaryOriginal;
      const formErrors = state.formErrors;

      if (conditionTriggers[id]) {
        const conditions = conditionTriggers[id];
        conditions.forEach((c) => {
          const targetComponent = structuredClone(componentsDictionary[id]);

          const isConditionMet = checkInputCondition({
            operator: c.operator,
            conditionComponent: targetComponent,
            currentValue: value,
            conditionValue: c.equalsValue,
          });

          const setterComponenetUpdated = structuredClone(
            componentsDictionaryOrigianl[c.setterComponentId],
          );

          if (isConditionMet) {
            c.actions.forEach((a) => {
              console.log(a);

              if (a.type === "property") {
                switch (a.config.propertyKey) {
                  case "label": {
                    console.log("1");
                    setterComponenetUpdated.enLabel = a.config.propertyValue;
                    break;
                  }

                  case "hidden": {
                    setterComponenetUpdated[a.config.propertyKey] =
                      a.config.propertyValue;
                    break;
                  }
                  case "disabled": {
                    setterComponenetUpdated[a.config.propertyKey] =
                      a.config.propertyValue.value;
                    break;
                  }

                  case "helperText": {
                    console.log("2");
                    setterComponenetUpdated.description =
                      a.config.propertyValue;

                    break;
                  }

                  case "required": {
                    console.log("3");
                    setterComponenetUpdated.validation = {
                      ...setterComponenetUpdated.validation,

                      required: a.config.propertyValue.value,
                    };
                    break;
                  }

                  case "config": {
                    console.log("4");

                    setterComponenetUpdated.config = {
                      ...setterComponenetUpdated.config,
                      ...a.config.propertyValue,
                    };

                    break;
                  }
                }
              } else {
                //   // TODO Handle Set Value
              }
              console.log(setterComponenetUpdated, "123");
            });
          }
          componentsDictionary[c.setterComponentId] = setterComponenetUpdated;
        });
      }

      if ("validation" in componentsDictionary[id]) {
        const validation = validateInput(componentsDictionary[id], value);
        if (validation) {
          formErrors[id] = validation;
        } else {
          delete formErrors[id];
        }
      }

      return {
        formState: updatedValue,
        componentsDictionary: componentsDictionary,
        formErrors,
      };
    }),
  getInputValues: (ids) => ids.map((id) => store.getState().formState[id]),
  getInput: (id: string) =>
    get().templateComponents.find((c) => c.id === id) ?? null,
  handleSubmit: () => {
    const inputComnponents = searchComponentsRecursive(
      get().templateComponents,
      (c) =>
        [
          "text-field",
          "text-area",
          "number",
          "date",
          "date-time",
          "checkbox",
          "radio-group",
          "autocomplete",
        ].includes(c.type),
    );
    const errors = inputComnponents.reduce(
      (acc, curr) => {
        const validationResult = validateInput(
          curr,
          get().getInputValue(curr.id),
        );
        if (validationResult) {
          acc[curr.id] = validationResult;
        }
        return acc;
      },
      {} as Record<string, string>,
    );

    if (Object.entries(errors).length) {
      return set({ formErrors: errors });
    }
    return get().formState;
  },
}));
