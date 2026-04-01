import { useState } from "react";

function Contador() {

  // Definindo o Estado chamado contador
  // Definindo a função setState chamada setContador
  const [contador, setContador] = useState<number>(0);

  function incrementar() {
    setContador(contador + 1);
  }

  return (
    <div>
      <h1>Componente Contador</h1>
      <h2>Valor: {contador}</h2>
      <button onClick={incrementar}>Incrementar ++</button>
    </div>
  )
}

export default Contador