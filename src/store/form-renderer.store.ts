import { create } from "zustand";
import type { TFormComponent } from "../types";

export const useFormRendererStore = create<{
  templateComponents: TFormComponent[];
  formState: Record<string, any>;
  formErrors: Record<string, string>;
  setFormState: (value: Record<string, any>) => void;
  setFormErrors: (value: Record<string, any>) => void;
  initTemplate: (components: TFormComponent[]) => void;
  getInputValue: (id: string) => any;
  getInputValues: (id: string[]) => any[];
  getInput: (id: string) => TFormComponent | null;
}>((set, get, store) => ({
  formErrors: {},
  templateComponents: [],
  formState: {},
  initTemplate: (components) => {
    const _initState = components.reduce(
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

    return set({ formState: _initState, templateComponents: components });
  },
  setFormState: (value) => {
    return set((state) => ({ formState: { ...state.formState, ...value } }));
  },
  setFormErrors: (value) => set({ formErrors: value }),
  getInputValue: (id) => get().formState[id],
  getInputValues: (ids) => ids.map((id) => store.getState().formState[id]),
  getInput: (id: string) =>
    get().templateComponents.find((c) => c.id === id) ?? null,
}));
