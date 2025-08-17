import { useEffect, useState } from "react";
import type { TFormComponent } from "../../../../types";
import {
  Button,
  Card,
  Divider,
  Modal,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { useFormBuilderStore } from "../../../../store/form-builder.store";
import ConditionalTab from "./components/conditional-tab.component";
import GeneralTab from "./components/general-tab.component";
import ConfigTab from "./components/config-tab.component";
import ValidationTab from "./components/validation-tab.component";
import ColumnsFormComponentEdit from "./components/columns-form-component-edit.component";

const TABS = {
  GENERAL: 0,
  CONFIG: 1,
  VALIDATION: 2,
  CONDITIONAL: 3,
};

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "80vw",
  height: "85vh",
  bgcolor: "background.paper",
  boxShadow: 24,
  overflow: "auto",
};

const BuilderInputEdit = () => {
  const templateComponentToEdit = useFormBuilderStore(
    (state) => state.templateComponentToEdit,
  );

  const updateTemplateComponent = useFormBuilderStore(
    (state) => state.updateTemplateComponent,
  );

  const unsetTemplateComponentToEdit = useFormBuilderStore(
    (state) => state.unsetTemplateComponentToEdit,
  );

  const [currentTab, setCurrentTab] = useState(TABS.GENERAL);

  const [inputProperties, setInputProperties] = useState<TFormComponent>(
    null as any,
  );

  useEffect(() => {
    if (templateComponentToEdit) {
      setInputProperties(templateComponentToEdit);
      setCurrentTab(TABS.GENERAL);
    }
  }, [templateComponentToEdit]);

  if (!inputProperties) return null;

  return (
    <Modal
      open={!!inputProperties && !!templateComponentToEdit}
      onClose={unsetTemplateComponentToEdit}
      slotProps={{
        backdrop: {
          sx: { background: "rgba(0,0,0,0.05)" },
        },
      }}
    >
      <Card sx={style}>
        <Stack gap={1.5} sx={{ height: "100%" }}>
          <Stack
            direction="row"
            sx={{ p: 1.5, pb: 0 }}
            alignItems="center"
            justifyContent="space-between"
          >
            <Typography variant="h6">{inputProperties.enLabel}</Typography>
            <Stack direction="row" gap={1}>
              <Button onClick={unsetTemplateComponentToEdit}>Close</Button>
              <Button
                color="success"
                variant="contained"
                onClick={() => {
                  updateTemplateComponent(inputProperties);
                  unsetTemplateComponentToEdit();
                }}
              >
                Save
              </Button>
            </Stack>
          </Stack>
          <Divider flexItem />
          {!inputProperties.isLayoutComponent && (
            <Stack direction="row" alignItems="end">
              <Tabs value={currentTab} onChange={(_, v) => setCurrentTab(v)}>
                <Tab label="General" value={TABS.GENERAL} />
                {inputProperties.type !== "checkbox" && (
                  <Tab label="Validation" value={TABS.VALIDATION} />
                )}
                {(inputProperties.type === "autocomplete" ||
                  inputProperties.type === "radio-group") && (
                  <Tab label="Config" value={TABS.CONFIG} />
                )}
                <Tab label="Conditional" value={TABS.CONDITIONAL} />
                {/* <Tab label="Item Three" /> */}
              </Tabs>
            </Stack>
          )}
          <Stack gap={2} sx={{ p: 2, height: "100%", overflow: "auto" }}>
            {!inputProperties.isLayoutComponent && (
              <>
                {currentTab === TABS.GENERAL && (
                  <GeneralTab
                    propertyKey={inputProperties.key}
                    enLabel={inputProperties.enLabel}
                    arLabel={inputProperties.arLabel}
                    description={inputProperties.description}
                    hidden={inputProperties.hidden ?? false}
                    disabled={inputProperties.disabled ?? false}
                    onChange={(v) => {
                      setInputProperties((prev) => ({ ...prev, ...v }) as any);
                    }}
                  />
                )}

                {currentTab === TABS.CONFIG && (
                  <>
                    {(inputProperties.type === "autocomplete" ||
                      inputProperties.type === "radio-group") && (
                      <ConfigTab
                        config={inputProperties.config}
                        type={inputProperties.type as any}
                        onChange={(newConfig: any) =>
                          setInputProperties((prev) => ({
                            ...prev,
                            config: newConfig,
                          }))
                        }
                      />
                    )}
                  </>
                )}
                {currentTab === TABS.VALIDATION && (
                  <ValidationTab
                    inputProperties={inputProperties}
                    onChange={(validation) =>
                      setInputProperties((prev) => ({
                        ...prev,
                        validation: validation as any,
                      }))
                    }
                  />
                )}
                {currentTab === TABS.CONDITIONAL && (
                  <ConditionalTab
                    currentInput={inputProperties}
                    conditions={inputProperties.conditons ?? []}
                    onChange={(v) =>
                      setInputProperties((prev) => ({ ...prev, conditons: v }))
                    }
                  />
                )}
              </>
            )}
            {inputProperties.type === "columns" && (
              <ColumnsFormComponentEdit
                config={inputProperties.config}
                onChange={(v) =>
                  setInputProperties((prev) => ({ ...prev, config: v }))
                }
              />
            )}
          </Stack>
        </Stack>
      </Card>
    </Modal>
  );
};

export default BuilderInputEdit;
