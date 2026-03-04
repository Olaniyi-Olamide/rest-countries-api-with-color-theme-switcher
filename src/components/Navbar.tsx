//import MoonIcon from "../assets/icon-moon.svg";
// import SunIcon from "../assets/icon-sun.svg";
import { useCountries } from "../context/CountriesContext";
import { MoonIcon } from "lucide-react";
import { SunIcon } from "lucide-react";

function Navbar() {
  const { darkTheme, handleToggleTheme } = useCountries();
  return (
    <div className="bg-Grey50 dark:bg-Blue900 flex items-center justify-between px-[1rem] py-[1.5rem] md:px-[2.5rem] shadow-lg">
      <p className="text-Grey950 dark:text-White font-bold">
        Where in the world?
      </p>

      <button
        className="bg-transparent border-none text text-Grey950 dark:text-White text-[1rem] flex items-center space-x-2.5"
        onClick={handleToggleTheme}
      >
        {darkTheme ? (
          <>
            <SunIcon />
            <span>Light Mode </span>
          </>
        ) : (
          <>
            <MoonIcon />
            <span>Dark Mode </span>
          </>
        )}
      </button>
    </div>
  );
}

export default Navbar;
