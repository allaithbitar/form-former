import { useEffect, useState } from "react";

const useDebounce = (value: any = null, delay = 300) => {
  const [delayedValue, setDelayedValue] = useState(value);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDelayedValue(value);
    }, delay);

    return () => {
      clearTimeout(timeout);
    };
  }, [delay, value]);
  return delayedValue;
};

export default useDebounce;
