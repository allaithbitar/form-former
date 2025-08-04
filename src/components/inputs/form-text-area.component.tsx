import type { ComponentProps } from "react";
import FormTextField from "./form-text-field.component";

type Props = ComponentProps<typeof FormTextField>;

const FormTextArea = ({ rows = 5, ...props }: Props) => {
  return (
    <FormTextField
      {...props}
      label={props.label ?? "Text Area"}
      multiline
      rows={rows}
    />
  );
};

export default FormTextArea;
