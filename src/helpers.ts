import type { TFormComponent } from "./types";

export function isBuilderComponent(obj: any): obj is TFormComponent {
  return "type" in obj;
}

export function isNullOrUndefined<T>(
  obj: T | undefined | null,
): obj is null | undefined {
  return obj === null || typeof obj === "undefined";
}

export function isEmpty(value: string | number | object | null | undefined) {
  if (isNullOrUndefined(value)) {
    return true;
  }

  if (typeof value === "object" && Array.isArray(value) && value.length === 0)
    return true;

  if (typeof value === "object" && !Object.keys(value).length) return true;

  if (typeof value === "string" && value === "") return true;

  if (typeof value === "number" && value === 0) return true;

  return false;
}
