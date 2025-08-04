// Proyecto Inspirado en el estilo Walmart con productos precargados y manejo de unidades
import ListaCompras from "./ListaCompras";

function App() {
  return (
    <div
      style={{
        display: "flex",          // centrado en pantalla
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",          // alto completo
        backgroundColor: "#f2f2f2"
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          border: "2px solid #0071ce", // azul walmart
          borderRadius: "10px",
          padding: "2rem",
          width: "400px",
          textAlign: "center",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)"
        }}
      >
        <h1 style={{ color: "#0071ce" }}>🛒 Lista de Compras Walmart</h1>
        <ListaCompras />
      </div>
    </div>
  );
}

export default App;












