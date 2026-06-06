import { useState } from "react";
import "./App.css";
import A from "./Components/A";

function App() {
  const [name1, setName1] = useState("Apple");
  const [name2, setName2] = useState("Bat");
  const [name3, setName3] = useState("Cat");
  return (
    <>
      <A name1={name1} name2={name2} name3={name3}></A>
    </>
  );
}

export default App;
