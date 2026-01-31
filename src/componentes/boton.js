import React from "react";

function Boton({ texto, esBotondeclick, manejarclic }) {
  return (
    <button
      className={esBotondeclick ? "boton-clic " : "boton-reiniciar"}
      onClick={manejarclic}
    >
      {texto}
    </button>
  );
}
export default Boton; 