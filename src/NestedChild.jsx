import { useContext } from "react";
import MyContext from "./MyContext";

function NestedChild() {
  const data = useContext(MyContext);

  return (
    <div>
      <h4>Nested Child Component</h4>
      <p>Received Context Data: {data}</p>
    </div>
  );
}

export default NestedChild;
