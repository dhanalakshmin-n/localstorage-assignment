import useCustomHook from "./custom-hook/useCustomHook";

function App() {
  const [value, updateValue] = useCustomHook();

  return (
    <div>
      <p>Current value: {value}</p>
      <button onClick={() => updateValue("Hello")}>
        Click here
      </button>
    </div>
  );
}

export default App;






