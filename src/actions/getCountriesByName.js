export async function getCountriesByName(name) {
    const url = `https://restcountries.com/v3.1/name/${encodeURIComponent(name)}`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error('No se encontró el país');
    }
    const data = await response.json();
    return data;
}