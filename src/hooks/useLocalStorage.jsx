import { useState } from "react";

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error Reading Local Storage Key ${key}`, error);
      return initialValue;
    }
  });

  function setValueFunc(_value) {
    try {
      const valueToStore = _value instanceof Function ? _value(value) : _value;
      setValue(valueToStore);

      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.warn(`Error Setting Local Storage Key ${key}`, error);
    }
  }

  return [value, setValueFunc];
}
