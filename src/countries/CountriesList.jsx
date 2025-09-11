import CountryCard from "../Componentes/CountryCard";

function CountriesList({ countries }) {
  return (
    <div>
      {countries.length > 0 ? (
        countries.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))
      ) : (
        <p>No hay resultados todavía</p>
      )}
    </div>
  );
}

export default CountriesList;
