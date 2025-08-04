import { useEffect, useState, type ReactNode } from "react";
import type {
  TAutocompleteFormComponentProps,
  TListItem,
  TRadioGroupFormComponentProps,
  TStaticSourceOptions,
  TUrlSourceOptions,
} from "../../types";

export default function InputOptionsLoader({
  componentConfig,
  children,
}: {
  componentConfig:
    | TAutocompleteFormComponentProps["config"]
    | TRadioGroupFormComponentProps["config"];
  children: (value: { options: TListItem[]; isMulti: boolean }) => ReactNode;
}) {
  const [options, setOptions] = useState<TListItem[]>([]);

  useEffect(() => {
    if (componentConfig?.sourceType === "static") {
      setOptions((componentConfig.sourceOptions as TStaticSourceOptions).items);
      return;
    }

    if (componentConfig?.sourceType === "url") {
      const { url, labelProperty, mapResponse, valueProperty } =
        componentConfig.sourceOptions as TUrlSourceOptions;
      fetch(url)
        .then((res) => res.json())
        .then((json) => {
          const mapped = json.map((i: any) => ({
            label: i[labelProperty],
            value: i[valueProperty],
          }));
          setOptions(mapped);
        });
    }
  }, [componentConfig?.sourceOptions, componentConfig?.sourceType]);

  const isMulti =
    (componentConfig as TAutocompleteFormComponentProps["config"])?.isMulti ??
    false;
  return children({ options, isMulti });
}
