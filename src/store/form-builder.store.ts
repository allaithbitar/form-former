import { create } from "zustand";
import type { TFormComponent } from "../types";

export const useFormBuilderStore = create<{
  builderComponents: TFormComponent[];
  templateComponents: TFormComponent[];
  templateComponentToEdit: TFormComponent | null;
  updateTemplateComponent: (component: TFormComponent) => void;
  deleteTemplateComponent: (component: TFormComponent) => void;
  addTemplateComponent: (component: TFormComponent) => void;
  setTemplateComponentToEdit: (component: TFormComponent) => void;
  unsetTemplateComponentToEdit: () => void;
}>((set) => ({
  builderComponents: [
    {
      type: "text-field",
      id: "1",
      enLabel: "Text Field",
      arLabel: "حقل محارف",
      description: "",
      layout: {
        columns: 12,
      },
    },
    {
      type: "text-area",
      id: "2",
      enLabel: "Text Area",
      arLabel: "منطقة محارف",
      description: "",
      layout: {
        columns: 12,
      },
    },
    {
      type: "number",
      id: "3",
      enLabel: "Number",
      arLabel: "رقم",
      description: "",

      layout: {
        columns: 12,
      },
    },
    {
      type: "date",
      id: "4",
      enLabel: "Date",
      arLabel: "التاريخ",
      description: "",
      layout: {
        columns: 12,
      },
    },
    {
      type: "date-time",
      id: "5",
      enLabel: "Date Time",
      arLabel: "تاريخ وقت",
      description: "",
      layout: {
        columns: 12,
      },
    },
    {
      type: "checkbox",
      id: "6",
      enLabel: "Checkbox",
      arLabel: "تشك بوكس",
      description: "",
      layout: {
        columns: 12,
      },
    },
    {
      type: "radio-group",
      id: "7",
      enLabel: "Radio Group",
      arLabel: "اختيار",
      description: "",
      layout: {
        columns: 12,
      },
      validation: {},
      config: {
        sourceType: "static",
        sourceOptions: {
          items: [
            { label: "Item 1", value: "1" },
            { label: "Item 2", value: "2" },
            { label: "Item 3", value: "3" },
          ],
        },
      },
    },
    // {
    //   type: "select",
    //   id: "8",
    //   enLabel: "Select Input",
    //   arLabel: "اختيار",
    //   description: "",
    //   layout: {
    //     columnSize: 12,
    //   },
    //   validation: {},
    //   config: {
    //     sourceType: "static",
    //     sourceOptions: {
    //       items: [
    //         { label: "Item 1", value: "1" },
    //         { label: "Item 2", value: "2" },
    //         { label: "Item 3", value: "3" },
    //       ],
    //     },
    //   },
    // },
    {
      type: "autocomplete",
      id: "9",
      enLabel: "Autocomplete",
      arLabel: "إكمال تلقائي",
      description: "",
      layout: {
        columns: 12,
      },
      config: {
        isMulti: false,
        sourceType: "static",
        sourceOptions: {
          items: [{ label: "1", value: "1" }],
        },
      },
    },
  ],
  templateComponents: [],
  templateComponentToEdit: null,
  setTemplateComponentToEdit: (component) =>
    set({ templateComponentToEdit: component }),

  unsetTemplateComponentToEdit: () => set({ templateComponentToEdit: null }),

  addTemplateComponent: (component) =>
    set((state) => {
      return {
        templateComponents: [
          ...state.templateComponents,
          { ...component, id: Date.now().toString() },
        ],
      };
    }),

  updateTemplateComponent: (component) =>
    set((state) => {
      console.log(component);

      const clone = structuredClone(state.templateComponents);
      const index = clone.findIndex((c) => c.id === component.id);
      clone[index] = component;
      return { templateComponents: clone };
    }),
  deleteTemplateComponent: (component) =>
    set((state) => {
      const filtered = state.templateComponents.filter(
        (c) => c.id !== component.id,
      );
      return { templateComponents: filtered };
    }),
}));
