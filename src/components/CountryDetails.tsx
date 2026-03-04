import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Spinner } from "./ui/spinner";

type Country = {
  flags: {
    png: string;
    alt: string;
  };
  name: {
    common: string;
    nativeName: number;
  };
  languages: string;
  currencies: {
    cur: {
      symbol: string;
      name: string;
    };
  };
  population: string;
  region: string;
  subregion: string;
  borders: string[];
  tld: string;
  capital: string[];
};

function CountryDetails() {
  const { name } = useParams();
  const navigate = useNavigate();
  const [country, setCountry] = useState<Country | null>(null);

  useEffect(
    function () {
      async function getCountryDetails() {
        const res = await fetch(`https://restcountries.com/v3.1/alpha/${name}`);

        const data = await res.json();
        setCountry(data[0]);
      }
      getCountryDetails();
    },
    [name]
  );

  function handleBackBtn() {
    navigate("/");
  }

  if (!country)
    return (
      <div className="flex justify-center items-center dark:bg-Blue950 min-h[100vh]">
        <Spinner className="size-8 w-[3rem] h-[3rem] md:w-[8rem] md:h-[8rem] mt-[6rem] text-Grey950 dark:text-White" />
      </div>
    );

  // const { languages } = country;
  const nativeNames =
    Object.values(country.name.nativeName ?? {})
      .map((names) => names.common)
      .join(", ") || "N/A";

  const languages = country.languages
    ? Object.values(country.languages).join(", ")
    : "N/A";

  const currencies = country.currencies
    ? Object.values(country.currencies)
        .map((cur) => `${cur.name} (${cur.symbol})`)
        .join(", ")
    : "N/A";

  return (
    <div className="dark:bg-Blue950 py-[2rem] space-y-6 min-h-[100vh]">
      <button
        className="bg-Grey50 dark:bg-Blue900 px-[1.3rem] py-[0.5rem] text-Grey950 dark:text-White text-[1rem] border-none shadow-lg mx-[2rem] lg:mx-[3rem] rounded-sm"
        onClick={handleBackBtn}
      >
        <span className="font-bold text-[1.3rem] pr-2">&larr;</span> Back
      </button>

      <div className="flex flex-col md:flex-row gap-[2rem]">
        <figure className="flex items-center justify-center">
          <img
            src={country.flags.png}
            alt={country.flags.alt}
            className="h-[12rem] w-[20rem] md:mx-[1rem] lg:mx-[3rem]"
          />
        </figure>
        <figcaption className="ml-[1.5rem] max-w-[50%]">
          <h2 className="font-bold text-Grey950 dark:text-White text-[1.5rem] mb-[1rem]">
            {country.name.common}
          </h2>

          <div className="flex flex-col md:flex-row gap-[2.5rem]">
            <section>
              <p className="text-Grey950 dark:text-White text-[0.8rem] font-semibold mb-[1rem]">
                Native Name:{" "}
                <span className="text-[0.8rem] opacity-[0.6]">
                  {nativeNames}
                </span>
              </p>
              <p className="text-Grey950 dark:text-White text-[0.8rem] font-semibold mb-[1rem]">
                Population:{" "}
                <span className="text-[0.8rem] opacity-[0.6]">
                  {Number(country.population).toLocaleString()}
                </span>
              </p>
              <p className="text-Grey950 dark:text-White text-[0.8rem] font-semibold mb-[1rem]">
                Region{" "}
                <span className="text-[0.8rem] opacity-[0.6]">
                  {country.region}
                </span>
              </p>
              <p className="text-Grey950 dark:text-White text-[0.8rem] font-semibold mb-[1rem]">
                Sub Region:{" "}
                <span className="text-[0.8rem] opacity-[0.6]">
                  {country.subregion}
                </span>
              </p>
              <p className="text-Grey950 dark:text-White text-[0.8rem] font-semibold mb-[1rem]">
                Capital:{" "}
                <span className="text-[0.8rem] opacity-[0.6]">
                  {country.capital[0]}
                </span>
              </p>
            </section>

            <section>
              <p className="text-Grey950 dark:text-White text-[0.8rem] font-semibold mb-[1rem]">
                Top Level Domain{" "}
                <span className="text-[0.8rem] opacity-[0.6]">
                  {country.tld}
                </span>
              </p>
              <p className="text-Grey950 dark:text-White text-[0.8rem] font-semibold mb-[1rem]">
                Currencies:{" "}
                <span className="text-[0.8rem] opacity-[0.6]">
                  {currencies}
                </span>
              </p>
              <p className="text-Grey950 dark:text-White text-[0.8rem] font-semibold mb-[1rem]">
                Languages:{" "}
                <span className="text-[0.8rem] opacity-[0.6]">{languages}</span>
              </p>
            </section>
          </div>

          <div className="flex flex-col md:flex-row gap-[1.5rem]">
            <h3 className="text-Grey950 dark:text-White text-[1.1rem] font-bold">
              Border Countries:
            </h3>

            <div className="flex items-center gap-[0.5rem]">
              {country.borders?.slice(0, 3).map((border) => (
                <figure
                  className="bg-Grey50 dark:bg-Blue900 px-[1.1rem] py-[0.5rem] text-Grey950 dark:text-White text-[1rem] border-none shadow-lg"
                  key={border}
                >
                  {border}
                </figure>
              ))}
            </div>
          </div>
        </figcaption>
      </div>
    </div>
  );
}

export default CountryDetails;
