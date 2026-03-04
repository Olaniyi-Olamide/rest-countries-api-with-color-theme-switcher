import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { useCountries } from "../context/CountriesContext";

const regions = [
  // { label: "Filter by Region", value: "Filter by Region" },
  { label: "Africa", value: "Africa" },
  { label: "Americas", value: "Americas" },
  { label: "Asia", value: "Asia" },
  { label: "Europe", value: "Europe" },
  { label: "Oceania", value: "Oceania" },
];

export function SelectRegion() {
  const { region, setRegion } = useCountries();

  console.log(region);

  return (
    <Select items={regions} value={region} onValueChange={setRegion}>
      <SelectTrigger className="w-full max-w-48 bg-Grey50 dark:bg-Blue900 text-Grey950 dark:text-White border-none shadow-lg px-[1.8rem] py-[1.6rem]">
        <SelectValue placeholder="Filter by Region" />
      </SelectTrigger>

      <SelectContent className="shadow-xl border-none">
        <div className="bg-Grey400">
          <SelectGroup className="border-none rounded-none shadow px-[1.8rem] py-[1.6rem]">
            {/* <SelectLabel>Regions</SelectLabel> */}
            {regions.map((region) => (
              <SelectItem key={region.value} value={region.value}>
                {region.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </div>
      </SelectContent>
    </Select>
  );
}
