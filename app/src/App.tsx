import { NavLink, Route, Routes } from "react-router-dom";
import { Diario } from "./pages/Diario";
import { Calcolatori } from "./pages/Calcolatori";
import { Stili, Stile } from "./pages/Stili";
import { Tavola } from "./pages/Tavola";
import { Libro } from "./pages/Libro";

export function App() {
  return (
    <>
      <header className="top">
        <NavLink to="/diario" className="brand"><img src={`${import.meta.env.BASE_URL}luppolo.png`} alt="Luppolo" width={34} height={33} />Luppol</NavLink>
        <nav>
          <NavLink to="/calcolatori">Calcolatori</NavLink>
          <NavLink to="/stili">Stili</NavLink>
          <NavLink to="/tavola">A tavola</NavLink>
          <NavLink to="/libro">Il libro</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Diario />} />
          <Route path="/diario" element={<Diario />} />
          <Route path="/calcolatori" element={<Calcolatori />} />
          <Route path="/stili" element={<Stili />} />
          <Route path="/stili/:id" element={<Stile />} />
          <Route path="/tavola" element={<Tavola />} />
          <Route path="/libro" element={<Libro />} />
          <Route path="*" element={<Diario />} />
        </Routes>
      </main>
      <footer className="foot">Luppol · luppol.it · Valori indicativi: bevi responsabilmente.</footer>
    </>
  );
}
