import { Button } from "@mui/material";
import type { TSharedFormComponentProps } from "../../types";

type TProps = Pick<TSharedFormComponentProps<void>, "label"> & {
  onClick: () => void;
};

const FormButtonInput = ({ label, onClick }: TProps) => {
  return (
    <Button variant="contained" onClick={onClick} fullWidth>
      {label}
    </Button>
  );
};

export default FormButtonInput;
