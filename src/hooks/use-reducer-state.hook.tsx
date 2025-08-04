import { useReducer, useRef } from "react";

function useReducerState<T>(initialState: T) {
  const stateRef = useRef(initialState);
  const [state, onChange] = useReducer(
    (curr: T, update: Partial<T> | ((curr: T) => T)) => {
      stateRef.current = {
        ...curr,
        ...(typeof update === "function" ? update(curr) : update),
      };
      return {
        ...curr,
        ...(typeof update === "function" ? update(curr) : update),
      };
    },
    initialState,
  );
  return [state, onChange, stateRef];
}

export default useReducerState;
