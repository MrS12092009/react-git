import { useState } from "react";
import Button from "./components/Button";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("")

  const saveTodos = () => {
    setTodos([...todos, text]);
    setText("");
  };

  return (
    <div>
      <input onChange={(e) => setText(e.target.value)} value={text}/>
      <Button text="บันทึก" handle={saveTodos} />
      <ol>
        {todos.map((i)  => (
          <li>{i}</li>
        ))}
      </ol>
    </div>
  );
}



//ตัวอย่างไว้ดู

// import { useState } from "react";
// import Button from "./components/Button";

// export default function App()  {
//   const [counter, setCounter] = useState(0);
//   const [text, setText] = useState("");
//   return (
//     <>
//     {counter}
//     <Button text="ปุ้ม +" handle={() => {setCounter(counter +1)}}/>
//     <Button text="ปุ้ม -" /> <tr />
//     <input onChange={(e) => setText(e.target.value)} /> <br />
//     {text}
//     </>
//   );
// }