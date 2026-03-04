import { createContext, useContext, useEffect, useState } from "react";

interface Prop {
  children: React.ReactNode;
}
interface Context {
  loading: boolean;
  countries: Countries[];
  filteredCountry: Countries[];
  searchCountries: string;
  setSearchCountries: (param: string) => void;
  region: string | null;
  setRegion: React.Dispatch<React.SetStateAction<string | null>>;
  darkTheme: boolean;
  handleToggleTheme: () => void;
}

export type Countries = {
  name: { common: string };
  flags: { png: string; alt: string };
  population: string;
  region: string;
  capital: string[];
  cca3: string;
};

const CountriesContext = createContext<Context | undefined>(undefined);

function CountriesProvider({ children }: Prop) {
  const [searchCountries, setSearchCountries] = useState("");
  const [region, setRegion] = useState<string | null>(null);
  const [countries, setCountries] = useState<Countries[]>([]);
  const [loading, setLoading] = useState(false);
  const [darkTheme, setDarkTheme] = useState<boolean>(true);

  function handleToggleTheme() {
    setDarkTheme((theme) => !theme);
  }

  useEffect(
    function () {
      async function getCountries() {
        setLoading(true);
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,capital,region,flags,population,cca3"
        );
        const data = await res.json();
        // console.log(data);

        console.log(data);
        setCountries(data);
        setLoading(false);
      }
      getCountries();
    },
    [setLoading]
  );

  const filteredCountry = countries.filter((country) => {
    const searchedCountry = `${country.name.common}`
      .toLowerCase()
      .includes(searchCountries.toLowerCase());

    const filterRegion = region ? country.region === region : true;

    return searchedCountry && filterRegion;
  });

  return (
    <CountriesContext.Provider
      value={{
        loading,
        countries,
        filteredCountry,
        searchCountries,
        setSearchCountries,
        region,
        setRegion,
        darkTheme,
        handleToggleTheme,
      }}
    >
      {children}
    </CountriesContext.Provider>
  );
}

function useCountries() {
  const context = useContext(CountriesContext);

  if (!context) throw new Error("Error");

  return context;
}

// eslint-disable-next-line react-refresh/only-export-components
export { useCountries, CountriesProvider };
