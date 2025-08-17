import { formatDate } from "date-fns";
import { DEFAULT_DATE_FORMAT, OPERATORS } from "../constants";
import { isEmpty, isNullOrUndefined } from "../helpers";
import type { TFormComponent } from "../types";

export const checkInputCondition = ({
  operator,
  conditionComponent,
  conditionValue,
  currentValue,
}: {
  operator: keyof typeof OPERATORS;
  conditionComponent: TFormComponent;
  conditionValue: any;
  currentValue: any;
}) => {
  switch (operator) {
    case OPERATORS.IsEmpty: {
      return (
        isNullOrUndefined(currentValue) ||
        (typeof currentValue === "string" && currentValue === "")
      );
    }

    case OPERATORS.NotIsEmpty: {
      return !isNullOrUndefined(currentValue) && currentValue !== "";
    }

    case OPERATORS.Contains: {
      switch (conditionComponent.type) {
        case "text-field":
        case "text-area": {
          return (
            !isNullOrUndefined(conditionValue) &&
            !isNullOrUndefined(currentValue) &&
            String(currentValue)
              .toLowerCase()
              .includes(String(conditionValue).toLowerCase())
          );
        }
        default:
          throw new Error("ERRORR");
      }
    }

    case OPERATORS.StartsWith: {
      switch (conditionComponent.type) {
        case "text-field":
        case "text-area": {
          return (
            !isNullOrUndefined(conditionValue) &&
            !isNullOrUndefined(currentValue) &&
            String(currentValue)
              .toLowerCase()
              .startsWith(String(conditionValue).toLowerCase())
          );
        }
        default:
          throw new Error("ERRORR");
      }
    }

    case OPERATORS.EndsWith: {
      switch (conditionComponent.type) {
        case "text-field":
        case "text-area": {
          return (
            !isNullOrUndefined(conditionValue) &&
            !isNullOrUndefined(currentValue) &&
            String(currentValue)
              .toLowerCase()
              .endsWith(String(conditionValue).toLowerCase())
          );
        }
        default:
          throw new Error("ERRORR");
      }
    }

    case OPERATORS.IsEqualTo: {
      switch (conditionComponent.type) {
        case "text-field":
        case "text-area": {
          return (
            !isNullOrUndefined(currentValue) &&
            !isNullOrUndefined(conditionValue) &&
            String(currentValue).toLowerCase() ===
              String(conditionValue).toLowerCase()
          );
        }
        case "number": {
          return (
            !isNullOrUndefined(currentValue) &&
            !isNullOrUndefined(conditionValue) &&
            Number(currentValue) === Number(conditionValue)
          );
        }
        case "date":
        case "date-time": {
          return (
            !isNullOrUndefined(currentValue) &&
            !isNullOrUndefined(conditionValue) &&
            new Date(currentValue.split("T")[0] || "").getTime() -
              new Date(conditionValue.split("T")[0] || "").getTime() ===
              0
          );
        }
        case "checkbox": {
          return (
            !isNullOrUndefined(currentValue) &&
            !isNullOrUndefined(conditionValue) &&
            String(currentValue || "") === String(conditionValue)
          );
        }

        case "radio-group":
        case "autocomplete": {
          const isMulti =
            conditionComponent.type === "autocomplete" &&
            conditionComponent.config.isMulti;
          if (isMulti)
            return (
              Array.isArray(currentValue) &&
              Array.isArray(conditionValue) &&
              currentValue.length === conditionValue.length &&
              currentValue.every(
                (i) => !!conditionValue.find((ii) => i.value === ii.value),
              )
            );

          return (
            !isNullOrUndefined(currentValue) &&
            !isNullOrUndefined(conditionValue) &&
            currentValue.value === conditionValue.value
          );
        }
        default:
          throw new Error("ERRORR");
      }
    }

    case OPERATORS.NotEqualTo: {
      switch (conditionComponent.type) {
        case "text-field":
        case "text-area": {
          return (
            !isNullOrUndefined(currentValue) &&
            !isNullOrUndefined(conditionValue) &&
            String(currentValue).toLowerCase() !==
              String(conditionValue).toLowerCase()
          );
        }
        case "number": {
          return (
            !isNullOrUndefined(currentValue) &&
            !isNullOrUndefined(conditionValue) &&
            Number(currentValue) !== Number(conditionValue)
          );
        }
        case "date":
        case "date-time": {
          return (
            !isNullOrUndefined(currentValue) &&
            !isNullOrUndefined(conditionValue) &&
            new Date(currentValue.split("T")[0] || "").getTime() -
              new Date(conditionValue.split("T")[0]).getTime() !==
              0
          );
        }
        case "checkbox": {
          return (
            !isNullOrUndefined(currentValue) &&
            !isNullOrUndefined(conditionValue) &&
            String(currentValue || "") !== String(conditionValue)
          );
        }

        case "radio-group":
        case "autocomplete": {
          const isMulti =
            conditionComponent.type === "autocomplete" &&
            conditionComponent.config.isMulti;

          if (isMulti)
            return (
              Array.isArray(currentValue) &&
              Array.isArray(conditionValue) &&
              (currentValue.length !== conditionValue.length ||
                !currentValue.every(
                  (i) => !!conditionValue.find((ii) => i.value === ii.value),
                ))
            );

          return (
            !isNullOrUndefined(currentValue) &&
            !isNullOrUndefined(conditionValue) &&
            currentValue.value !== conditionValue.value
          );
        }

        default:
          throw new Error("ERRORR");
      }
    }
    case OPERATORS.GreaterThan: {
      switch (conditionComponent.type) {
        case "number": {
          return (
            !isNullOrUndefined(currentValue) &&
            !isNullOrUndefined(conditionValue) &&
            Number(currentValue) > Number(conditionValue)
          );
        }
        case "date":
        case "date-time": {
          return (
            !isNullOrUndefined(currentValue) &&
            !isNullOrUndefined(conditionValue) &&
            new Date(currentValue.split("T")[0] || "").getTime() -
              new Date(conditionValue.split("T")[0]).getTime() >
              0
          );
        }
        default:
          throw new Error("ERRORR");
      }
    }
    case OPERATORS.GreaterThanOrEqual: {
      switch (conditionComponent.type) {
        case "number": {
          return (
            !isNullOrUndefined(currentValue) &&
            !isNullOrUndefined(conditionValue) &&
            Number(currentValue) >= Number(conditionValue)
          );
        }
        case "date":
        case "date-time": {
          return (
            !isNullOrUndefined(currentValue) &&
            !isNullOrUndefined(conditionValue) &&
            new Date(currentValue.split("T")[0] || "").getTime() -
              new Date(conditionValue.split("T")[0]).getTime() >=
              0
          );
        }
        default:
          throw new Error("ERRORR");
      }
    }
    case OPERATORS.LessThan: {
      switch (conditionComponent.type) {
        case "number": {
          return (
            !isNullOrUndefined(currentValue) &&
            !isNullOrUndefined(conditionValue) &&
            Number(currentValue) < Number(conditionValue)
          );
        }
        case "date":
        case "date-time": {
          return (
            !isNullOrUndefined(currentValue) &&
            !isNullOrUndefined(conditionValue) &&
            new Date(currentValue.split("T")[0] || "").getTime() -
              new Date(conditionValue.split("T")[0]).getTime() <
              0
          );
        }
        default:
          throw new Error("ERRORR");
      }
    }
    case OPERATORS.LessThanOrEqual: {
      switch (conditionComponent.type) {
        case "number": {
          return (
            !isNullOrUndefined(currentValue) &&
            !isNullOrUndefined(conditionValue) &&
            Number(currentValue) <= Number(conditionValue)
          );
        }
        case "date":
        case "date-time": {
          return (
            !isNullOrUndefined(currentValue) &&
            !isNullOrUndefined(conditionValue) &&
            new Date(currentValue.split("T")[0] || "").getTime() -
              new Date(conditionValue.split("T")[0]).getTime() <=
              0
          );
        }
        default:
          throw new Error("ERRORR");
      }
    }
    default: {
      throw new Error("ERRRORRRR");
    }
  }
};

export const searchComponentsRecursive = (
  components: TFormComponent[],
  searchFn: (component: TFormComponent) => boolean,
) => {
  const matches: TFormComponent[] = [];

  const queue: TFormComponent[] = [...components];

  while (queue.length) {
    const c = queue.shift();
    if (!c) continue;

    switch (c.type) {
      case "columns": {
        if (searchFn(c)) {
          matches.push(c);
        }
        c.config.childs
          .filter((cc) => !!cc.content)
          .forEach((cc) => queue.push(cc.content!));
        break;
      }
      default: {
        if (searchFn(c)) {
          matches.push(c);
        }
        break;
      }
    }
  }

  return matches;
};

export const getComponentParent = (
  components: TFormComponent[],
  filterFn: (component: TFormComponent) => boolean,
) => {
  let match: TFormComponent | null = null;

  const queue: TFormComponent[] = [...components];

  while (queue.length) {
    const component = queue.shift();

    if (!component) continue;

    switch (component.type) {
      case "columns": {
        const validChilds = component.config.childs
          .map((c) => c.content)
          .filter((c) => !isNullOrUndefined(c));

        const hasMatch = validChilds.some((c) => filterFn(c));

        if (hasMatch) {
          match = component;
          break;
        } else {
          queue.push(...validChilds);
        }

        break;
      }
      default: {
        break;
      }
    }
  }

  return match as TFormComponent | null;
};

export const validateInput = (input: TFormComponent, normalizedValue: any) => {
  switch (input.type) {
    case "text-area":
    case "text-field": {
      const { maxLength, minLength, required } = input.validation ?? {};

      if (!isNullOrUndefined(required) && required && isEmpty(normalizedValue))
        return `Required`;

      if (
        !isNullOrUndefined(maxLength) &&
        (normalizedValue as string).length > maxLength
      )
        return `Max length must be ${maxLength} or shorter`;

      if (
        !isNullOrUndefined(minLength) &&
        (normalizedValue as string).length < minLength
      )
        return `Min length must be ${minLength} or longer`;
      break;
    }

    case "number": {
      const { required, maxValue, minValue } = input.validation ?? {};

      if (!isNullOrUndefined(required) && required && isEmpty(normalizedValue))
        return `Required`;

      if (
        !isNullOrUndefined(maxValue) &&
        (normalizedValue as number) > maxValue
      )
        return `Max Value must be ${maxValue} or lower`;

      if (
        !isNullOrUndefined(minValue) &&
        (normalizedValue as number) < minValue
      )
        return `Min value must be ${minValue} or higher`;
      break;
    }

    case "date":
    case "date-time": {
      const { required, maxDate, minDate } = input.validation ?? {};

      console.log({ required, maxDate, minDate, input });

      if (!isNullOrUndefined(required) && required && isEmpty(normalizedValue))
        return `Required`;

      if (
        !isNullOrUndefined(maxDate) &&
        new Date(normalizedValue).getTime() > new Date(maxDate).getTime()
      )
        return `Max Date must be ${formatDate(new Date(maxDate), DEFAULT_DATE_FORMAT)} or lower`;

      if (
        !isNullOrUndefined(minDate) &&
        new Date(normalizedValue).getTime() < new Date(minDate).getTime()
      )
        return `Min Date must be ${formatDate(new Date(minDate), DEFAULT_DATE_FORMAT)} or higher`;
      break;
    }
    case "radio-group":
    case "autocomplete": {
      const { required } = input.validation ?? {};

      if (!isNullOrUndefined(required) && required && isEmpty(normalizedValue))
        return `Required`;
    }
  }
};
