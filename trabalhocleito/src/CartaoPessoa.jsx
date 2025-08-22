function CartaoPessoa({ nome, idade, profissao }) {
  return (
    <div style={{ 
      border: "1px solid #ccc", 
      borderRadius: "10px", 
      padding: "10px", 
      margin: "10px", 
      width: "200px",
      boxShadow: "2px 2px 8px rgba(0,0,0,0.1)" 
    }}>
      <h2>{nome}</h2>
      <p>Idade: {idade}</p>
      <p>Profissão: {profissao}</p>
    </div>
  );
}

export default CartaoPessoa;