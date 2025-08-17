import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import BuilderComponent from "./components/builder-componenet.component";
import { DndContext, type DragEndEvent } from "@dnd-kit/core";
import BuilderFormArea from "./components/builder-form-area.component";
import { isBuilderComponent } from "../../helpers";
import type { TFormComponent } from "../../types";
import BuilderInputEdit from "./components/builder-input-edit/builder-input-edit.component";
import { ExpandMore } from "@mui/icons-material";
import { useFormBuilderStore } from "../../store/form-builder.store";
import { useMemo } from "react";

const FormBulder = () => {
  const addTemplateComponent = useFormBuilderStore(
    (state) => state.addTemplateComponent,
  );

  const getTemplateComponent = useFormBuilderStore(
    (state) => state.getTemplateComponent,
  );

  const updateTemplateComponent = useFormBuilderStore(
    (state) => state.updateTemplateComponent,
  );

  const handleDragEng = (e: DragEndEvent) => {
    const { collisions, over, active } = e;
    if (!over || !collisions?.length) return;
    let dropzone = over.id;
    const draggedComponent = active.data.current;

    if (draggedComponent && isBuilderComponent(draggedComponent)) {
      if (dropzone === "root-level") {
        addTemplateComponent(draggedComponent as TFormComponent);
      } else {
        dropzone = (over.data.current?.parentId as string) || "";

        const targetZoneComponent = structuredClone(
          getTemplateComponent({
            id: String(dropzone),
          }),
        );

        if (!targetZoneComponent) return;

        if (targetZoneComponent.type === "columns") {
          const index = Number(over.data.current?.index ?? (0 as number));

          targetZoneComponent.config.childs[index].content = {
            ...draggedComponent,
            id: Date.now().toString(),
          };
          updateTemplateComponent(targetZoneComponent);
        }
      }
    }
  };

  const builderComponents = useFormBuilderStore(
    (state) => state.builderComponents,
  );

  const { layoutComponents, inputComponents } = useMemo(
    () =>
      builderComponents.reduce(
        (acc, curr) => {
          if (curr.isLayoutComponent) {
            acc.layoutComponents.push(curr);
          } else {
            acc.inputComponents.push(curr);
          }
          return acc;
        },
        {
          layoutComponents: [] as TFormComponent[],
          inputComponents: [] as TFormComponent[],
        },
      ),
    [builderComponents],
  );

  return (
    <Stack
      sx={{ width: "100%", minHeight: "100vh", alignItems: "start" }}
      direction="row"
    >
      <DndContext onDragEnd={handleDragEng}>
        <Stack
          sx={{
            width: 400,
            height: "100%",
          }}
        >
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMore />}>
              <Typography>Data Components</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Stack sx={{ gap: 1 }}>
                {inputComponents.map((c) => (
                  <BuilderComponent key={c.id} label={c.enLabel} data={c} />
                ))}
              </Stack>
            </AccordionDetails>
          </Accordion>
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMore />}>
              <Typography>Layout Components</Typography>
            </AccordionSummary>
            <AccordionDetails>
              {layoutComponents.map((c) => (
                <BuilderComponent key={c.id} label={c.enLabel} data={c} />
              ))}
            </AccordionDetails>
          </Accordion>
        </Stack>
        <Divider flexItem orientation="vertical" />
        <BuilderFormArea />
        <Divider flexItem orientation="vertical" />
        <BuilderInputEdit />
      </DndContext>
    </Stack>
  );
};

export default FormBulder;
