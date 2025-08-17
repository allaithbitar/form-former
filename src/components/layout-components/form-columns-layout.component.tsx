import { Box, Card, Stack } from "@mui/material";
import type { TColumnsFormComponentProps } from "../../types";
import { useDroppable } from "@dnd-kit/core";
import BuilderComponentRenderer from "../form-builder/components/builder-component-renderer.component";
import { useMemo } from "react";
import RendererComponentRenderer from "../form-rendere/renderer-component-renderer.component";

const ColumnDrop = ({
  idx,
  id,
  column,
}: {
  column: TColumnsFormComponentProps["config"]["childs"][number];
  idx: number;
  id: string;
}) => {
  const columnId = useMemo(() => (Date.now() + idx).toString(), [idx]);

  const { setNodeRef, isOver } = useDroppable({
    id: columnId,
    data: { parentId: id, index: idx },
    disabled: !!column.content,
  });

  return (
    <Box
      ref={setNodeRef}
      sx={{
        minHeight: 200,
        width: `${column.span !== "" ? ((column.span as number) / 12) * 100 : "100"}%`,
        borderWidth: 2,
        borderColor: "transparent",
        borderStyle: "dashed",
        ...(isOver && {
          borderColor: (theme) => theme.palette.success.light,
        }),
      }}
    >
      {column.content ? (
        <BuilderComponentRenderer c={column.content} />
      ) : (
        <Card
          elevation={0}
          sx={{
            border: "dashed 2px grey",
            height: "100%",
            width: "100%",
            display: "grid",
            placeItems: "center",
            p: 2,
            textAlign: "center",
          }}
        >
          Drop Your component here
        </Card>
      )}
    </Box>
  );
};

const FormColumnsLayout = ({
  config,
  id,
  builderMode,
}: Pick<TColumnsFormComponentProps, "config"> &
  (
    | {
        builderMode?: false;
        id?: never;
      }
    | {
        builderMode?: true;
        id: string;
      }
  )) => {
  return (
    <Stack
      direction="row"
      sx={{
        width: "100%",
        gap: 2,
      }}
    >
      {config.childs.map((c, idx) => {
        if (builderMode) {
          return <ColumnDrop id={id} idx={idx} column={c} />;
        }
        {
          console.log(c.content, "123");
        }
        return (
          <Stack
            sx={{
              width: `${c.span !== "" ? ((c.span as number) / 12) * 100 : "100"}%`,
            }}
          >
            {c.content && <RendererComponentRenderer id={c.content!.id} />}
          </Stack>
        );
      })}
    </Stack>
  );
};

export default FormColumnsLayout;
