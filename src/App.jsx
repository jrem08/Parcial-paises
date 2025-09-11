import { useState } from "react";
import Search from "./Componentes/Search";
import CountriesList from "./countries/CountriesList";
import "./App.css";


function App() {
  const [countries, setCountries] = useState([]);

  return (
    <div className= "app-container">
      <h1 className= "title">Buscador de países</h1>
      <Search setCountries={setCountries} />
      <CountriesList countries={countries} />
    </div>
  );
}

export default App;
