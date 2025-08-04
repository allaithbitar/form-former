import {
  Autocomplete,
  Card,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useEffect,
  memo,
  useState,
} from "react";
// import {
//   useOnChangeIndexTemplateMutation,
//   useOnRenderIndexTemplateMutation,
// } from "../redux/api/indexTemplateApi";
// import LoadingOverlay from "./LoadingOverlay";
// import VirtualizedAutoComplete from "./VirtualizedAutoComplete";
import { DesktopDatePicker } from "@mui/x-date-pickers";
import { parseISO } from "date-fns";

export const transformFormIoComponentToApiComponent = ({
  formComponent,
  currentComponentValue,
}) => {
  const {
    IsDependantOn,
    DependantOnProperty,
    validate,
    uniqueKey,
    label,
    arabicLabel,
    attributes,
    DefaultValueOptions,
    referenceNumberOptions,
    referenceNumberOption,
  } = formComponent;

  const getValue = () => {
    if (currentComponentValue === null || currentComponentValue === undefined)
      return "";

    return typeof currentComponentValue !== "undefined"
      ? typeof currentComponentValue !== "string"
        ? String(currentComponentValue)
        : currentComponentValue
      : "";
  };

  return {
    DocPropertyName: uniqueKey, // PropertyDisplayName: formComponent.label,
    DocPropertyDataType: attributes.datatype,
    DocPropertyValue: getValue(),
    PropertyIsRequired: validate?.required,
    DependantOnProperty,
    IsDependantOn,
    Cardinality: attributes.cardinality,
    PropertyEnDisplayName: label,
    PropertyArDisplayName: arabicLabel,
    DefaultValueOptions,
    ReferenceNumberConfigID: (() => {
      if (!currentComponentValue) {
        return referenceNumberOptions?.autoGenerate
          ? referenceNumberOption?.value
          : "";
      }
      return "";
    })(),
    ...(formComponent.listProperties
      ? { ...formComponent.listProperties, IsList: true }
      : {}),
    // ...(originalLists ? { List: originalLists[keysDictionary[key]] } : {})
  };
};

const FormContext = createContext();

const PanelComponent = ({ component }) => (
  <Card sx={{ border: "solid 1px rgba(0,0,0,0.2)" }}>
    <Stack>
      <Typography
        sx={{ p: 1.5, background: (theme) => theme.palette.grey["100"] }}
      >
        {component.title}
      </Typography>
      <Divider />
      <Stack sx={{ p: 2 }}>
        {component.components.map((comp) => (
          <FormComponent key={comp.uniqueKey} component={comp} />
        ))}
      </Stack>
    </Stack>
  </Card>
);

const TabsComponent = ({ component }) => {
  const [tab, setTab] = useState(0);
  return (
    <Card sx={{ border: "solid 1px rgba(0,0,0,0.2)" }}>
      <Stack>
        <Stack
          sx={{
            flexDirection: "row",
            background: (theme) => theme.palette.grey["100"],
          }}
        >
          {component.components.map((c, idx) => (
            <Typography sx={{ p: 1.5, background: tab }} key={c.key}>
              {c.label}
            </Typography>
          ))}
        </Stack>
        <Divider />
        <Stack sx={{ p: 2 }}>
          {component.components[tab]?.components.map((comp) => (
            <FormComponent key={comp.uniqueKey} component={comp} />
          ))}
        </Stack>
      </Stack>
    </Card>
  );
};

const ColumnsComponent = ({ component }) => (
  <Stack sx={{ gap: 2, flexDirection: "row" }}>
    {component.columns?.map((c, idx) => (
      // eslint-disable-next-line react/no-array-index-key
      <Stack key={idx} sx={{ width: "100%", flex: c.currentWidth / 12 }}>
        {c.components.map((comp) => (
          <FormComponent key={comp.uniqueKey} component={comp} />
        ))}
      </Stack>
    ))}
  </Stack>
);

const TextInputComponent = memo(({ value, onChange, name }) => (
  <TextField
    fullWidth
    value={value}
    onChange={(e) =>
      onChange({
        propertyName: name,
        propertyValue: e.target.value,
      })
    }
  />
));

const NumberInputComponent = ({ value, onChange, name }) => (
  <TextField
    value={value || ""}
    onChange={(e) => {
      const isEmpty = e.target.value.trim() === "";
      console.log({ isEmpty, e: e.target.value });
      const isNumber = !isNaN(Number(e.target.value));
      if (isNumber)
        onChange({
          propertyName: name,
          propertyValue: Number(isEmpty ? null : Number(e.target.value)),
        });
    }}
  />
);

const DateInputComponent = memo(({ value, onChange, name }) => {
  const parsedValue = value ? parseISO(value) : null;
  return (
    <DesktopDatePicker
      value={parsedValue}
      onChange={(v) =>
        onChange({
          propertyName: name,
          propertyValue: v ? v.toISOString() : "",
        })
      }
    />
  );
});

const FormInput = ({ component, inputDocPropery, children }) => {
  console.log(component);
  const {
    state: { lists, values },
    handlePropertyValueChange,
  } = useContext(FormContext);
  const name = component.uniqueKey;
  const label = component.label;
  const isList = !!component.listProperties;
  const isMulti = component.attributes.cardinality === "MULTI";
  const dependantOnProperty = component.DependantOnProperty;
  const dependantOnPropertyValue = values[component.DependantOnProperty];
  const value = values[name];

  const labelAlignmentMapping = {
    "left-left": {
      flexDirection: "row",
      justifyContent: "start",
    },
    "left-right": {
      flexDirection: "row",
      justifyContent: "end",
    },
    "right-left": {
      flexDirection: "row-reverse",
      justifyContent: "start",
    },
    top: {
      flexDirection: "columns",
    },
    bottom: {
      flexDirection: "columns-reverse",
    },
  };

  // const dependantOnProperty = component.DependantOnProperty;
  // const dependantOnPropertyValue = values[component.DependantOnProperty];
  // const prevDependantOnPropertyValue = usePrevious(dependantOnPropertyValue);
  // const isRequired=component.

  return (
    <Stack
      gap={1}
      sx={{
        ...labelAlignmentMapping[component.labelPosition],
      }}
    >
      <Typography sx={{ width: `${component.labelWidth ?? 30}%` }}>
        {label}
      </Typography>
      {children({
        isList,
        isMulti,
        lists,
        value,
        values,
        handlePropertyValueChange,
        name,
        dependantOnProperty,
        dependantOnPropertyValue,
      })}
    </Stack>
  );
};

const AutoCompleteComponent = memo(
  ({
    value,
    lists,
    onChange,
    name,
    isMulti,
    dependantOnProperty,
    dependantOnPropertyValue,
  }) => {
    const options = useMemo(() => lists[name] ?? [], [lists, name]);
    const multiple = isMulti;
    const prevDependantOnPropertyValue = usePrevious(dependantOnPropertyValue);

    const _value = useMemo(() => {
      if (multiple) {
        return (
          (Array.isArray(value) &&
            value?.map((v) => options.find((o) => o.id === v))) ||
          []
        );
      }
      return lists[name]?.find((v) => v.id === value) ?? null;
    }, [multiple, lists, name, value, options]);

    useEffect(() => {
      if (
        JSON.stringify(dependantOnPropertyValue ?? "") !==
        JSON.stringify(prevDependantOnPropertyValue ?? "")
      ) {
        onChange({
          propertyName: name,
          propertyValue: _value ?? "",
          // propertyComponent: component,
          // currentFormValues: { ...values, [dependantOnProperty]: dependantOnPropertyValue },
          fireOnChange: true,
          fireOnChangePropertyName: dependantOnProperty,
        });
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
      dependantOnPropertyValue,
      prevDependantOnPropertyValue,
      _value,
      dependantOnProperty,
    ]);

    return (
      <VirtualizedAutoComplete
        value={_value}
        multiple={multiple}
        fullWidth
        // isOptionEqualToValue={(o, v) => o.id === v.id}
        options={options}
        getOptionLabel={(o) => o.nameEN ?? ""}
        onChange={(_, v) =>
          onChange({
            propertyName: name,
            propertyValue: multiple ? v.map((i) => i.id) : (v?.id ?? ""),
          })
        }
        renderInput={(props) => <TextField {...props} />}
      />
    );
  },
);

const getUpdatedDataFromDocProperties = (DocProperties) =>
  DocProperties.reduce(
    (acc, curr) => {
      acc.values[curr.DocPropertyName] = curr.DocPropertyValue;
      if (curr.List) {
        acc.lists[curr.DocPropertyName] = curr.List;
      }
      if (curr.DependantOnProperty) {
        acc.onChangeProperties[curr.DocPropertyName] = curr.DependantOnProperty;
      }
      return acc;
    },
    { values: {}, lists: {}, onChangeProperties: {} },
  );

const FormComponent = memo(({ component }) => {
  console.log(component.type);
  switch (component.input) {
    case false: {
      switch (component.type) {
        case "columns": {
          return <ColumnsComponent component={component} />;
        }
        case "panel": {
          return <PanelComponent component={component} />;
        }
        case "tabs": {
          return <TabsComponent component={component} />;
        }

        default: {
          return (
            <div>
              {JSON.stringify({
                key: component.key,
                type: component.type,
              })}
            </div>
          );
        }
      }
    }
    default: {
      return (
        <FormInput component={component}>
          {({
            value,
            handlePropertyValueChange,
            name,
            isMulti,
            dependantOnProperty,
            dependantOnPropertyValue,
            lists,
          }) => {
            switch (component.type) {
              case "textarea": {
                return (
                  <TextInputComponent
                    value={value}
                    onChange={handlePropertyValueChange}
                    name={name}
                  />
                );
              }
              case "date":
              case "datetime": {
                return (
                  <DateInputComponent
                    value={value}
                    onChange={handlePropertyValueChange}
                    name={name}
                  />
                );
              }
              case "select":
              case "customSelect": {
                return (
                  <AutoCompleteComponent
                    isMulti={isMulti}
                    dependantOnProperty={dependantOnProperty}
                    dependantOnPropertyValue={dependantOnPropertyValue}
                    lists={lists}
                    onChange={handlePropertyValueChange}
                    name={name}
                    value={value}
                  />
                );
              }
              case "number": {
                return (
                  <NumberInputComponent
                    value={value}
                    onChange={handlePropertyValueChange}
                    name={name}
                  />
                );
              }
              default: {
                return (
                  <div>
                    {JSON.stringify({
                      key: component.key,
                      type: component.type,
                      isMulti,
                    })}
                  </div>
                );
              }
            }
          }}
        </FormInput>
      );
    }
  }
});

const FormRenderer = ({ indexTemplate, onChange }) => {
  const [onRenderIndexTemplate, { isLoading: isLoadingOnRender }] =
    useOnRenderIndexTemplateMutation();
  const [onChangeIndexTemplate, { isLoading: isLoadingOnChange }] =
    useOnChangeIndexTemplateMutation();

  const { components, classId } = useMemo(() => {
    if (!indexTemplate) return {};
    const { FORM_OBJECT, DOCUMENT_CLASS_ID, ...rest } = indexTemplate;

    const _comps = JSON.parse(FORM_OBJECT).components;
    return { ...rest, components: _comps, classId: DOCUMENT_CLASS_ID };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [indexTemplate?.ID]);

  const [state, setState, stateRef] = useReducerState({
    lists: [],
    values: {},
    onChangeProperties: [],
  });

  useEffect(() => {
    if (!indexTemplate) return;
    const docProperties = components.map((c) =>
      transformFormIoComponentToApiComponent({
        formComponent: c,
        currentComponentValue: "",
      }),
    );

    (async () => {
      const { DocProperties } = await onRenderIndexTemplate({
        ClassID: classId,
        DocProperties: docProperties,
        lang: "en",
      }).unwrap();
      const { values, lists, onChangeProperties } =
        getUpdatedDataFromDocProperties(DocProperties);
      setState({
        values,
        lists,
        onChangeProperties,
        docProperties,
      });
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [indexTemplate?.ID]);

  const handlePropertyValueChange = useCallback(
    async ({
      propertyName,
      propertyValue,
      propertyComponent,
      fireOnChange,
      fireOnChangePropertyName,
    }) => {
      const updatedValues = {
        ...stateRef.current.values,
        [propertyName]: propertyValue,
      };
      const docProperties = state.docProperties;

      if (fireOnChange) {
        const finalData = {
          lang: "en",
          ClassID: classId,
          DocProperties: docProperties.map((p) => ({
            ...p,
            DocPropertyValue: updatedValues[p.DocPropertyName],
          })),
          ChangedProperty: fireOnChangePropertyName,
          ChangedType: 1,
        };

        const { DocProperties: updatedDocProperties, MultiConfigResults } =
          await onChangeIndexTemplate(finalData).unwrap();
        const { values, lists, onChangeProperties } =
          getUpdatedDataFromDocProperties(updatedDocProperties);
        setState((prev) => ({
          ...prev,
          values: { ...prev.values, ...values },
          lists: { ...prev.lists, ...lists },
          onChangeProperties: {
            ...prev.onChangeProperties,
            ...onChangeProperties,
          },
          docProperties: updatedDocProperties,
        }));
      } else {
        setState((prev) => ({
          ...prev,
          values: updatedValues,
        }));
      }
      onChange({
        values: state.values,
        isValid: true,
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.docProperties, classId, onChangeIndexTemplate, setState],
  );

  useEffect(() => {
    console.log({ s: state.values, r: stateRef.current.values });
  }, [state.values]);

  return (
    // eslint-disable-next-line react/jsx-no-constructed-context-values
    <FormContext.Provider
      value={{ state, setState, handlePropertyValueChange }}
    >
      <Stack gap={2} sx={{ position: "relative" }}>
        {components?.map((c) => <FormComponent key={c.key} component={c} />)}
      </Stack>
      {(isLoadingOnChange || isLoadingOnRender) && <LoadingOverlay />}
    </FormContext.Provider>
  );
};

export default FormRenderer;
