import { create } from "zustand";
import type { TFormComponent } from "../types";
import {
  getComponentParent,
  searchComponentsRecursive,
} from "../helpers/form.helpers";

export const useFormBuilderStore = create<{
  builderComponents: TFormComponent[];

  templateComponents: TFormComponent[];

  templateComponentToEdit: TFormComponent | null;

  updateTemplateComponent: (component: TFormComponent) => void;

  getTemplateComponent: (
    searchDto: Partial<TFormComponent>,
  ) => TFormComponent | null;

  getBuilderComponent: (
    searchDto: Partial<TFormComponent>,
  ) => TFormComponent | null;

  searchTemplateComponents: (
    searchFn: (component: TFormComponent) => boolean,
  ) => TFormComponent[];

  deleteTemplateComponent: (component: TFormComponent) => void;

  addTemplateComponent: (component: TFormComponent) => void;

  setTemplateComponentToEdit: (component: TFormComponent) => void;

  unsetTemplateComponentToEdit: () => void;
}>((set, get) => ({
  builderComponents: [
    {
      id: "1",
      key: "",
      type: "text-field",
      enLabel: "Text Field",
      arLabel: "حقل محارف",
      description: "",
      layout: {
        columns: 12,
      },

      isLayoutComponent: false,
    },
    {
      type: "text-area",
      id: "2",
      key: "",
      enLabel: "Text Area",
      arLabel: "منطقة محارف",
      description: "",
      layout: {
        columns: 12,
      },

      isLayoutComponent: false,
    },
    {
      type: "number",
      id: "3",
      key: "",
      enLabel: "Number",
      arLabel: "رقم",
      description: "",

      layout: {
        columns: 12,
      },

      isLayoutComponent: false,
    },
    {
      type: "date",
      id: "4",
      key: "",
      enLabel: "Date",
      arLabel: "التاريخ",
      description: "",
      layout: {
        columns: 12,
      },

      isLayoutComponent: false,
    },
    {
      type: "date-time",
      id: "5",
      key: "",
      enLabel: "Date Time",
      arLabel: "تاريخ وقت",
      description: "",
      layout: {
        columns: 12,
      },

      isLayoutComponent: false,
    },
    {
      type: "checkbox",
      id: "6",
      key: "",
      enLabel: "Checkbox",
      arLabel: "تشك بوكس",
      description: "",
      layout: {
        columns: 12,
      },
      isLayoutComponent: false,
    },
    {
      type: "radio-group",
      id: "7",
      key: "",
      enLabel: "Radio Group",
      arLabel: "اختيار",
      description: "",
      layout: {
        columns: 12,
      },
      validation: {},
      config: {
        isMulti: false,
        sourceType: "static",
        sourceOptions: {
          items: [
            { label: "Item 1", value: "1" },
            { label: "Item 2", value: "2" },
            { label: "Item 3", value: "3" },
          ],
        },
      },

      isLayoutComponent: false,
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
      key: "",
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
      isLayoutComponent: false,
    },
    {
      id: "10",
      type: "columns",
      enLabel: "Columns",
      arLabel: "أعمدة",
      layout: {
        columns: 12,
      },
      isLayoutComponent: true,
      config: {
        childs: [
          { span: "", content: null },
          { span: "", content: null },
        ],
      },
    },
    {
      id: "11",
      type: "button",
      enLabel: "Button",
      arLabel: "زر",
      layout: {
        columns: 12,
      },
      isLayoutComponent: false,
      config: { buttonType: "submit" },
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
      const clone = structuredClone(state.templateComponents);

      let target = searchComponentsRecursive(
        clone,
        (c) => c.id === component.id,
      )[0];

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      target = Object.assign(target, component);

      return { templateComponents: clone };
    }),

  deleteTemplateComponent: (component) => {
    let clone = structuredClone(get().templateComponents);

    const parent = getComponentParent(clone, (c) => c.id === component.id);
    console.log({ parent });

    if (parent) {
      switch (parent.type) {
        case "columns": {
          const index = parent.config.childs.findIndex(
            (c) => c.content?.id === component.id,
          );

          if (index !== -1) {
            parent.config.childs[index] = {
              ...parent.config.childs[index],
              content: null,
            };
          }
          break;
        }
        default: {
          break;
        }
      }
    } else {
      clone = clone.filter((c) => c.id !== component.id);
    }
    console.log(clone);

    return set({ templateComponents: clone });
  },

  getTemplateComponent: (searchDto) => {
    return (
      get().searchTemplateComponents((c) => {
        return Object.entries(searchDto).every(([key, value]) => {
          return c[key as keyof typeof c] === value;
        });
      })[0] ?? null
    );
  },

  getBuilderComponent: (searchDto) => {
    return (
      searchComponentsRecursive(get().builderComponents, (c) => {
        return Object.entries(searchDto).every(([key, value]) => {
          return c[key as keyof typeof c] === value;
        });
      })[0] ?? null
    );
  },

  searchTemplateComponents: (searchFn) =>
    searchComponentsRecursive(get().templateComponents, searchFn),
}));
