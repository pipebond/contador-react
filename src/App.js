/* eslint-disable no-const-assign */
import "./App.css";
import r from "./img/R.png";
import Boton from "./componentes/boton";
import "./estilos/estilos.css";
import "./estilos/contador.css";
import Contador from "./componentes/contador";
import { useState } from "react";
function App() {
  const [numeroclic, setnumclics] = useState(0);
  const clic = () => {
    setnumclics(numeroclic + 1);
  };

  const reiniciarcontador = () => {
    setnumclics(0);
  };
  return (
    <div className="App">
      <div className="logo-rolex">
        <img className="rolex" src={r} alt="logo.rolex" />
      </div>
      <div className="contenedorconta">
        <Contador numeroclic={numeroclic} />
        <div className="content-botones">
          <Boton texto="clic" esBotondeclick={true} manejarclic={clic} />
          <Boton
            texto="reiniciar"
            esBotondeclick={false}
            manejarclic={reiniciarcontador}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
