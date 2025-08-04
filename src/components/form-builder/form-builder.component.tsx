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

type Props = {};

const FormBulder = (props: Props) => {
  const addTemplateComponent = useFormBuilderStore(
    (state) => state.addTemplateComponent,
  );

  const handleDragEng = (e: DragEndEvent) => {
    const { collisions, over, active } = e;
    if (!over || !collisions?.length) return;
    const draggedComponent = active.data.current;
    if (draggedComponent && isBuilderComponent(draggedComponent)) {
      addTemplateComponent(draggedComponent as TFormComponent);
    }
  };

  const builderComponents = useFormBuilderStore(
    (state) => state.builderComponents,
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
                {builderComponents.map((c) => (
                  <BuilderComponent key={c.id} label={c.enLabel} data={c} />
                ))}
              </Stack>
            </AccordionDetails>
          </Accordion>
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMore />}>
              <Typography>Layout Components</Typography>
            </AccordionSummary>
            <AccordionDetails></AccordionDetails>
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
