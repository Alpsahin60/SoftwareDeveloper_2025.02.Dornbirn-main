import Link from "next/link";
import { notFound } from "next/navigation";
import { getCountryByCode, formatPopulation, formatArea } from "@/lib/db";

export default async function CountryDetail({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const country = await getCountryByCode(code);

  if (!country) notFound();

  const stats = [
    { label: "Capital", value: country.Capital },
    { label: "Province", value: country.Province },
    { label: "Population", value: formatPopulation(country.Population) },
    { label: "Area", value: `${formatArea(country.Area)} km²` },
    { label: "Country Code", value: country.Code },
    {
      label: "Pop. Density",
      value: `${(country.Population / country.Area).toFixed(1)} per km²`,
    },
  ];

  return (
    <div className="py-12">
      <Link
        href="/country"
        className="mb-8 inline-flex items-center gap-1 text-sm text-gray-500 transition hover:text-white"
      >
        ← Back to countries
      </Link>

      <div className="mb-10">
        <span className="mb-2 inline-block rounded bg-blue-600/20 px-3 py-1 text-xs font-medium text-blue-400">
          {country.Code}
        </span>
        <h1 className="text-4xl font-bold">{country.Name}</h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-800 bg-gray-900/50 p-5"
          >
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className="mt-1 text-xl font-semibold text-white">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
