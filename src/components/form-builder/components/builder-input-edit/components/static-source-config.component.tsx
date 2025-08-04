import { Button, Divider, IconButton, Stack } from "@mui/material";
import type { TListItem } from "../../../../../types";
import { DeleteOutlined } from "@mui/icons-material";
import FormTextField from "../../../../inputs/form-text-field.component";

const StaticSourceConfig = ({
  items,
  onChange,
}: {
  items: TListItem[];
  onChange: (items: TListItem[]) => void;
}) => {
  const handleItemChange = (idx: number, item: TListItem) => {
    const clone = structuredClone(items);
    clone[idx] = item;
    onChange(clone);
  };

  const handleDeleteItem = (idx: number) => {
    const clone = structuredClone(items);
    clone.splice(idx, 1);
    onChange(clone);
  };

  const handleAddItem = () => {
    onChange([...items, { label: "", value: "" }]);
  };

  return (
    <Stack gap={2}>
      <Stack gap={1} sx={{ maxHeight: 500, overflow: "auto" }}>
        {items.map((item, idx) => (
          <Stack direction="row" key={idx} gap={1} alignItems="center">
            <IconButton
              sx={{ mt: 3 }}
              size="small"
              color="error"
              onClick={() => handleDeleteItem(idx)}
            >
              <DeleteOutlined />
            </IconButton>

            <FormTextField
              value={String(item.label)}
              onChange={(v) => {
                handleItemChange(idx, { ...item, label: v });
              }}
              label="Label"
            />
            <FormTextField
              value={String(item.value)}
              onChange={(v) => {
                handleItemChange(idx, { ...item, value: v });
              }}
              label="Value"
            />
            <Divider flexItem />
          </Stack>
        ))}
      </Stack>
      <Button variant="contained" onClick={handleAddItem}>
        Add
      </Button>
    </Stack>
  );
};

export default StaticSourceConfig;
