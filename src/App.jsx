import Counter from "./Counter";
import Child from "./Child";
import MyContext from "./MyContext";
import "./App.css";

function App() {
  const contextData = "Hello Dexter Morgan! Say hi to daddy!";

  return (
    <div className="container">
      <h1>Question 1: Counter Application</h1>
      <Counter />

      <hr />

      <h1>Question 2: Context API</h1>
      <MyContext.Provider value={contextData}>
        <Child />
      </MyContext.Provider>
    </div>
  );
}

export default App;