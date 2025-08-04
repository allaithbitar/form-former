import { useState } from "react";
import FormBulder from "./components/form-builder/form-builder.component";
import { createTheme, Stack, ThemeProvider } from "@mui/material";
import { useFormBuilderStore } from "./store/form-builder.store";
import FormRenderer from "./components/form-rendere/form-rendered.component";

function App() {
  const templateComponents = useFormBuilderStore(
    (state) => state.templateComponents,
  );

  const [theme] = useState(() =>
    createTheme({
      components: {
        MuiButton: {
          defaultProps: {
            disableElevation: true,
          },
        },
      },
    }),
  );
  return (
    <ThemeProvider theme={theme}>
      <Stack gap={2}>
        <FormBulder />
        <FormRenderer components={templateComponents} />
      </Stack>
    </ThemeProvider>
  );
}

export default App;
