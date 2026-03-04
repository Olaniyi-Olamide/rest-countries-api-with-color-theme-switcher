import { Spinner } from "./ui/spinner";
import { useCountries } from "../context/CountriesContext";
import { Link } from "react-router-dom";
import CountryItem from "./CountryItem";
//import Decoy from "../assets/Screenshot (123).png";

//const URL = "https://restcountries.com/v3.1/all?fields=name,capital,currencies";

function CountriesList() {
  const { loading, filteredCountry } = useCountries();

  if (loading)
    return (
      <div className="flex justify-center items-center">
        <Spinner className="size-8 w-[3rem] h-[3rem] md:w-[8rem] md:h-[8rem] mt-[6rem] text-Grey950 dark:text-White" />
      </div>
    );

  if (filteredCountry.length === 0)
    return (
      <p className="text-center text-[2rem] text-Grey950 dark:text-White">
        No result ):
      </p>
    );

  return (
    <figure className="bg-Grey50 dark:bg-Blue950 pb-[15rem] px-[2rem] md:px-[2.5rem] flex justify-center items-center mt-[2rem] shadow-lg">
      <ul className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-[2rem]">
        {filteredCountry.map((data) => {
          return (
            <Link to={`/details/${data.cca3}`} key={data.flags.png}>
              <CountryItem data={data} />
            </Link>
          );
        })}
      </ul>
    </figure>
  );
}

export default CountriesList;
