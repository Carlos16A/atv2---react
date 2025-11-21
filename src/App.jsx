import { useState } from "react";
import "./App.css";
import Botao from "./Botao"; // você criará depois no PASSO 3

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <h1>Contador React</h1>

      <h2
        style={{
          color:
            count > 0 ? "green" :
            count < 0 ? "red" :
            "black"
        }}
      >
        {count}
      </h2>

      <div className="botoes">
        <Botao title="+" onClick={() => setCount(count + 1)} />
        <Botao title="-" onClick={() => setCount(count - 1)} />
        <Botao title="Zerar" onClick={() => setCount(0)} />
      </div>
    </div>
  );
}

export default App;
