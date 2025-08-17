import { Button, IconButton, Stack } from "@mui/material";
import type { TColumnsFormComponentProps } from "../../../../../types";
import FormNumberInput from "../../../../inputs/form-number-input.component";
import { Add, DeleteOutlined } from "@mui/icons-material";

const ColumnsFormComponentEdit = ({
  config,
  onChange,
}: {
  config: TColumnsFormComponentProps["config"];
  onChange: (value: TColumnsFormComponentProps["config"]) => void;
}) => {
  const handleUpdateColumn = (idx: number, newValue: number | string) => {
    const clone = structuredClone(config.childs);
    clone[idx].span = newValue;
    console.log({ idx, newValue });

    onChange({ childs: clone });
  };

  const handleAddColumn = () => {
    onChange({ childs: [...config.childs, { span: "", content: null }] });
  };

  const handleDeleteColumn = (idx: number) => {
    const childs = config.childs.filter((_, index) => index !== idx);
    onChange({ childs });
  };

  return (
    <Stack gap={1}>
      {config.childs.map((c, idx) => (
        <Stack key={idx}>
          <FormNumberInput
            endAdornment={
              <IconButton color="error" onClick={() => handleDeleteColumn(idx)}>
                <DeleteOutlined />
              </IconButton>
            }
            label="column"
            value={c.span}
            onChange={(v) => handleUpdateColumn(idx, v)}
            helperText="leave empty for auto"
          />
        </Stack>
      ))}
      <Button startIcon={<Add />} variant="outlined" onClick={handleAddColumn}>
        Add Column
      </Button>
    </Stack>
  );
};

export default ColumnsFormComponentEdit;
