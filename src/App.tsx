import { useState } from "react";

type StudyItem = {
  id: number;
  title: string;
  done: boolean;
};

function App() {
  const [input, setInput] = useState<string>("");
  const [list, setList] = useState<StudyItem[]>([]);

  const addItem = () => {
    if (!input) return;

    const newItem: StudyItem = {
      id: Date.now(),
      title: input,
      done: false,
    };

    setList([...list, newItem]);
    setInput("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Study Tracker</h1>

      <input
        type="text"
        placeholder="O que você estudou hoje?"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={addItem}>Adicionar</button>

      <ul>
        {list.map((item) => (
          <li key={item.id}>
            {item.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;