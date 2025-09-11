import { useState } from "react";
import { getCountriesByName } from "../actions/getCountriesByName";

function Search({ setCountries }) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = async () => {
    try {
      const results = await getCountriesByName(searchTerm);
      setCountries(results);
    } catch (error) {
      console.error(error);
      setCountries([]);
    }
  };

  return (
    <div className="search-container">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Busca un país..."
      />
      <button onClick={handleSearch}>Buscar</button>
    </div>
  );
}

export default Search;
