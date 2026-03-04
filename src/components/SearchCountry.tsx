// import SearchIcon from "../assets/search-outline.svg";
import { useCountries } from "../context/CountriesContext";
import { SearchIcon } from "lucide-react";

function SearchCountry() {
  const { searchCountries, setSearchCountries } = useCountries();

  return (
    <div className="my-[1.5rem] flex items-center justify-center">
      <form
        className="bg-Grey50 dark:bg-Blue900 px-[2.5rem] py-[0.9rem] flex items-center space-x-8 rounded-lg shadow-md"
        onSubmit={(e) => e.preventDefault()}
      >
        <button
          className="bg-transparent border-none outline-none"
          type="submit"
        >
          <SearchIcon className="text-Grey400" />
          {/* <img
            src={SearchIcon}
            alt="SearchIcon"
            className="h-[2rem] w-[2rem]"
          /> */}
        </button>
        <input
          type="text"
          className="text-Grey400 dark:text-White text-semibold bg-transparent border-none outline-none"
          placeholder="Search for a country..."
          value={searchCountries}
          onChange={(e) => setSearchCountries(e.target.value)}
        />
      </form>
    </div>
  );
}

export default SearchCountry;
