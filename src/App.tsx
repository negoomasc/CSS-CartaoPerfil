// src/App.tsx
import "./App.css";

export default function App() {
  return (
    <div className="card">
      <img
        src="https://img.freepik.com/fotos-gratis/mulher-de-cabelo-castanho-longo_1308-179038.jpg?semt=ais_hybrid&w=740&q=80"
        alt="Foto de perfil"
        className="profile-img"
        width="150px"
      />
      <h2>Maria Silva</h2>
      <p>Desenvolvedora Front-end apaixonada por React e CSS.</p>
      <button className="btn">Seguir</button>
    </div>
  );
}