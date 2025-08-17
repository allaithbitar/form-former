import { useDroppable } from "@dnd-kit/core";
import { Card, Stack } from "@mui/material";
import { useFormBuilderStore } from "../../../store/form-builder.store";
import BuilderComponentRenderer from "./builder-component-renderer.component";

const BuilderFormArea = () => {
  const templateComponents = useFormBuilderStore(
    (state) => state.templateComponents,
  );

  const { setNodeRef, isOver } = useDroppable({ id: "root-level" });
  return (
    <Card
      sx={{
        width: "100%",
        m: 2,
      }}
    >
      <Stack
        ref={setNodeRef}
        sx={{
          gap: 1,
          p: 2,
          minHeight: 300,
          paddingBottom: 50,
          width: "100% ",
          borderWidth: 2,
          borderColor: "transparent",
          borderStyle: "dashed",
          ...(isOver && {
            borderColor: (theme) => theme.palette.success.light,
          }),
        }}
      >
        {templateComponents.map((c) => {
          return <BuilderComponentRenderer c={c} key={c.id} />;
        })}
      </Stack>
    </Card>
  );
};

export default BuilderFormArea;
