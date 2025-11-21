function Botao({ title, onClick }) {
  return (
    <button onClick={onClick} style={{ padding: "10px 20px", margin: "5px" }}>
      {title}
    </button>
  );
}

export default Botao;