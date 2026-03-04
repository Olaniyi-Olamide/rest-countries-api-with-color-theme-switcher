// import { useState } from "react";
// import CountriesList from "./components/CountriesList";
// //import CountryDetails from "./components/CountryDetails";
// import Navbar from "./components/Navbar";
// import SearchCountry from "./components/SearchCountry";
// import { SelectContinet } from "./components/SelectRegion";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Details from "./pages/Details";
import { useCountries } from "./context/CountriesContext";

function App() {
  const { darkTheme } = useCountries();
  return (
    <div className={`${darkTheme && "dark"}`}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details/:name" element={<Details />} />
      </Routes>
    </div>
  );
}
export default App;
