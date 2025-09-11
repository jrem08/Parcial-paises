import { useState } from "react";
import Search from "./Componentes/Search";
import CountriesList from "./countries/CountriesList";

function App() {
  const [countries, setCountries] = useState([]);

  return (
    <div>
      <h1>Buscador de países</h1>
      <Search setCountries={setCountries} />
      <CountriesList countries={countries} />
    </div>
  );
}

export default App;
