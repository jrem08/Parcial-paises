export const getCountriesByName = async (name) => {
  const response = await fetch(`https://restcountries.com/v3.1/name/${name}`);
  if (!response.ok) {
    throw new Error("No se pudo obtener el país");
  }
  const data = await response.json();
  return data;
};
