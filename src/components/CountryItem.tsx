type Country = {
  name: { common: string };
  flags: { png: string; alt: string };
  population: string;
  region: string;
  capital: string[];
};

interface Props {
  data: Country;
}

function CountryItem({ data }: Props) {
  return (
    <>
      <li key={data.flags.png}>
        <div className="max-w-[17rem] cursor-pointer">
          <img
            src={data.flags.png}
            alt={data.flags.alt}
            className="w-[17rem] h-[12rem] rounded-sm"
          />
          <figcaption className="bg-Grey50 dark:bg-Blue900 shadow px-[1rem] py-[1.5rem] rounded-sm space-y-2">
            <h3 className="text-Grey950 dark:text-White font-bold my-2">
              {data.name.common}
            </h3>

            <p className=" text-Grey950 dark:text-White text-[0.8rem] font-semibold">
              Population:{" "}
              <span className="text-[0.8rem] opacity-[0.6]">
                {Number(data.population).toLocaleString()}
              </span>
            </p>
            <p className="text-Grey950 dark:text-White text-[0.8rem] font-semibold">
              Region:{" "}
              <span className="text-[0.8rem] opacity-[0.6]">{data.region}</span>
            </p>
            <p className="text-Grey950 dark:text-White text-[0.8rem] font-semibold mb-[1rem]">
              Capital:{" "}
              <span className="text-[0.8rem] opacity-[0.6]">
                {data.capital[0]}
              </span>
            </p>
          </figcaption>
        </div>
      </li>
    </>
  );
}

export default CountryItem;
