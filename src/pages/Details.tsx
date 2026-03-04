import CountryDetails from "../components/CountryDetails";
import Navbar from "../components/Navbar";

function Details() {
  return (
    <div className="bg-Grey50 dar:bg-Blue950 h-[100vh]">
      <Navbar />
      <CountryDetails />
    </div>
  );
}

export default Details;
