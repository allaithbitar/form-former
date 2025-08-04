export const OPERATORS = {
  Contains: "Contains",
  StartsWith: "StartsWith",
  EndsWith: "EndsWith",
  IsEqualTo: "IsEqualTo",
  NotEqualTo: "NotEqualTo",
  GreaterThan: "GreaterThan",
  LessThan: "LessThan",
  GreaterThanOrEqual: "GreaterThanOrEqual",
  LessThanOrEqual: "LessThanOrEqual",
  Range: "Range",
  // IsNull: "IsNull",
  // IsNotNull: "IsNotNull",
  IsEmpty: "IsEmpty",
  NotIsEmpty: "NotIsEmpty",
} as const;

export const NUMBER_OPERATORS = {
  IsEqualTo: OPERATORS.IsEqualTo,
  NotEqualTo: OPERATORS.NotEqualTo,
  GreaterThan: OPERATORS.GreaterThan,
  GreaterThanOrEqual: OPERATORS.GreaterThanOrEqual,
  LessThan: OPERATORS.LessThan,
  LessThanOrEqual: OPERATORS.LessThanOrEqual,
  IsEmpty: OPERATORS.IsEmpty,
  NotIsEmpty: OPERATORS.NotIsEmpty,
};

export const DATE_OPERATORS = NUMBER_OPERATORS;

export const STRING_OPERATORS = {
  Contains: OPERATORS.Contains,
  IsEqualTo: OPERATORS.IsEqualTo,
  NotEqualTo: OPERATORS.NotEqualTo,
  StartsWith: OPERATORS.StartsWith,
  EndsWith: OPERATORS.EndsWith,
  IsEmpty: OPERATORS.IsEmpty,
  NotIsEmpty: OPERATORS.NotIsEmpty,
};

export const BOOOLEAN_OPERATORS = {
  IsEqualTo: OPERATORS.IsEqualTo,
  NotEqualTo: OPERATORS.NotEqualTo,
  IsEmpty: OPERATORS.IsEmpty,
  NotIsEmpty: OPERATORS.NotIsEmpty,
};

export const DEFAULT_DATE_TIME_FORMAT = "yyyy-MM-dd hh:mm aa";

export const DEFAULT_DATE_FORMAT = "yyyy-MM-dd";
