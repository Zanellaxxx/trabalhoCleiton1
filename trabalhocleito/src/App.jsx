import Produto from "./Produto";
import CartaoPessoa from "./CartaoPessoa";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>ATIVIDADE 01 - Componente inicial</h1>

      <h2>Produtos</h2>
      <Produto nome="Arroz" preco="10,00" />
      <Produto nome="Feijão" preco="8,50" />
      <Produto nome="Macarrão" preco="5,20" />

      <h2>Pessoas</h2>
      <CartaoPessoa nome="Rosemira" idade={25} profissao="Designer" />
      <CartaoPessoa nome="João" idade={30} profissao="Programador" />
      <CartaoPessoa nome="Cleomar" idade={22} profissao="Estudante" />
    </div>
  );
}

export default App;