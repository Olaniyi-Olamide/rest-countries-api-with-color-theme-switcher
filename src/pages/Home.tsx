import CountriesList from "../components/CountriesList";
import Navbar from "../components/Navbar";
import SearchCountry from "../components/SearchCountry";
import { SelectRegion } from "../components/SelectRegion";

function Home() {
  return (
    <div className="bg-Grey50 dark:bg-Blue950 min-h-[100vh]">
      <Navbar />

      <div className="flex justify-between md:items-center  px-[2rem] flex-col md:flex-row md:px-[3rem]">
        <SearchCountry />
        <SelectRegion />
      </div>

      <CountriesList />
    </div>
  );
}

export default Home;
