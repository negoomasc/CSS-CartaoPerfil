import "./App.css";

// Importando imagens locais
import milkshake01 from "./assets/milkshake01.jpg";
import milkshake02 from "./assets/milkshake02.jpg";
import milkshake03 from "./assets/milkshake03.jpg";

export default function App() {
  return (
    <div className="product-list">
      <div className="product">
        <img src={milkshake01} alt="Milkshake 01" />
        <h3>Milkshake 01</h3>
        <p>R$ 50,00</p>
        <button>Comprar</button>
      </div>
      <div className="product">
        <img src={milkshake02} alt="Milkshake 02" />
        <h3>Milkshake 02</h3>
        <p>R$ 70,00</p>
        <button>Comprar</button>
      </div>
      <div className="product">
        <img src={milkshake03} alt="Milkshake 03" />
        <h3>Milkshake 03</h3>
        <p>R$ 90,00</p>
        <button>Comprar</button>
      </div>
    </div>
  );
}
