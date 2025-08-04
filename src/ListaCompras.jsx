// Lista de compras con productos precargados y unidades
// incluye botones para sumar/restar unidades

import { useState } from "react";

function ListaCompras() {
  // Estado inicial con algunos productos pre-cargados
  const [productos, setProductos] = useState([
    { nombre: "Leche", cantidad: 1 },
    { nombre: "Pan", cantidad: 2 },
    { nombre: "Huevos", cantidad: 1 },
  ]);

  // Estado del input controlado para agregar nuevos productos
  const [nuevoProducto, setNuevoProducto] = useState("");

  // Agregar un nuevo producto si no existe
  const agregarProducto = () => {
    const nombreLimpio = nuevoProducto.trim();
    if (nombreLimpio === "") return;

    // Verificar si ya existe ese producto
    const productoExistente = productos.find(
      (prod) => prod.nombre.toLowerCase() === nombreLimpio.toLowerCase()
    );

    if (productoExistente) {
      // Si ya existe, le sumamos 1 unidad
      setProductos(
        productos.map((prod) =>
          prod.nombre.toLowerCase() === nombreLimpio.toLowerCase()
            ? { ...prod, cantidad: prod.cantidad + 1 }
            : prod
        )
      );
    } else {
      // Si no existe, lo agregamos con 1 unidad
      setProductos([...productos, { nombre: nombreLimpio, cantidad: 1 }]);
    }

    setNuevoProducto(""); // limpiar el input
  };

  // Incrementar unidades
  const incrementarCantidad = (index) => {
    const copia = [...productos];
    copia[index].cantidad++;
    setProductos(copia);
  };

  // Decrementar unidades
  const decrementarCantidad = (index) => {
    const copia = [...productos];
    copia[index].cantidad--;
    if (copia[index].cantidad <= 0) {
      // eliminar producto si cantidad llega a 0
      copia.splice(index, 1);
    }
    setProductos(copia);
  };

  return (
    <div>
      {/* Input para agregar productos */}
      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Añadir producto"
          value={nuevoProducto}
          onChange={(e) => setNuevoProducto(e.target.value)}
          style={{
            padding: "0.5rem",
            border: "1px solid #ccc",
            borderRadius: "5px",
            width: "70%",
          }}
        />
        <button
          onClick={agregarProducto}
          style={{
            backgroundColor: "#ffc220", // amarillo walmart
            color: "#000",
            border: "none",
            padding: "0.5rem",
            marginLeft: "0.5rem",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Agregar
        </button>
      </div>

      {/* Lista de productos */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {productos.map((producto, index) => (
          <li
            key={index}
            style={{
              marginBottom: "0.5rem",
              padding: "0.5rem",
              border: "1px solid #ccc",
              borderRadius: "5px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>
              {producto.nombre} ({producto.cantidad})
            </span>
            <div>
              <button
                onClick={() => incrementarCantidad(index)}
                style={{
                  backgroundColor: "#0071ce",
                  color: "white",
                  border: "none",
                  padding: "0.3rem 0.6rem",
                  borderRadius: "5px",
                  marginRight: "5px",
                  cursor: "pointer",
                }}
              >
                +
              </button>
              <button
                onClick={() => decrementarCantidad(index)}
                style={{
                  backgroundColor: "#ff3c00",
                  color: "white",
                  border: "none",
                  padding: "0.3rem 0.6rem",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                −
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListaCompras;
