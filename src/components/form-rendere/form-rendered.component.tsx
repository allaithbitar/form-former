import { useEffect } from "react";
import type { TFormComponent } from "../../types";
import { Card, Stack } from "@mui/material";
import { useFormRendererStore } from "../../store/form-renderer.store";

import RendererComponentRenderer from "./renderer-component-renderer.component";

const FormRenderer = ({ components }: { components: TFormComponent[] }) => {
  const initTemplate = useFormRendererStore((state) => state.initTemplate);

  const templateComponents = useFormRendererStore(
    (state) => state.templateComponents,
  );

  useEffect(() => {
    initTemplate(components);
  }, [components, initTemplate]);

  return (
    <Card elevation={5} sx={{ m: 2, p: 2 }}>
      <Stack
        component="form"
        gap={1}
        onSubmit={(e) => {
          console.log("submit");

          e.preventDefault();
        }}
      >
        {templateComponents.map((c) => (
          <RendererComponentRenderer id={c.id} key={c.id} />
        ))}
      </Stack>
    </Card>
  );
};

export default FormRenderer;
