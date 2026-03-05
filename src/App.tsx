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
