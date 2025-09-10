import React from "react"; 

function CountryCard({ country }) {
    return (
        <div>
            <h2>{country.name.common}</h2>
            <img src={country.flags.png} alt={`Bandera de ${country.name.common}`} width="100" />
            <p><strong>Capital:</strong> {country.capital ? country.capital[0] : 'N/A'}</p>
            <p><strong>Región:</strong> {country.region}</p>
            <p><strong>Población:</strong> {country.population.toLocaleString()}</p>
        </div>


    )
}

export default CountryCard;