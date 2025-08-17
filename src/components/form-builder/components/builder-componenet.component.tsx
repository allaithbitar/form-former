import { useDraggable } from "@dnd-kit/core";
import { Card, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";
import type { TFormComponent } from "../../../types";

type Props = {
  label: string;
  icon?: ReactNode;
  data: TFormComponent;
};

const BuilderComponent = ({ label, icon, data }: Props) => {
  const { setNodeRef, listeners, transform, attributes } = useDraggable({
    id: data.id,
    data,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  return (
    <Card
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={{ ...style, zIndex: 999 }}
    >
      <Stack direction="row" sx={{ p: 1, py: 3, cursor: "pointer" }}>
        {icon}
        <Typography>{label}</Typography>
      </Stack>
    </Card>
  );
};

export default BuilderComponent;
