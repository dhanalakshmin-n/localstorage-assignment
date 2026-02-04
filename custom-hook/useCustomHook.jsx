import { useState } from "react";

const useCustomHook = () => {
  const [data, setData] = useState(
    localStorage.getItem("10")
  );

  function updater(newData) {
    setData(newData);
    localStorage.setItem("10", newData);
  }

  return [data, updater];
};

export default useCustomHook;
