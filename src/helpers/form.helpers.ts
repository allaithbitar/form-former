import { OPERATORS } from "../constants";
import { isNullOrUndefined } from "../helpers";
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
