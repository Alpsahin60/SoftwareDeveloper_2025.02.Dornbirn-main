import Link from "next/link";
import { getAllCountries, searchCountries, formatPopulation, formatArea } from "@/lib/db";

export default async function CountryList({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const countries = q ? await searchCountries(q) : await getAllCountries();

  return (
    <div className="py-12">
      <h1 className="mb-2 text-3xl font-bold">Countries</h1>
      <p className="mb-8 text-gray-400">
        {q
          ? `${countries.length} result${countries.length !== 1 ? "s" : ""} for "${q}"`
          : `Showing all ${countries.length} countries`}
      </p>

      {/* Search */}
      <form action="/country" method="GET" className="mb-8">
        <div className="flex max-w-lg overflow-hidden rounded-xl border border-gray-700 bg-gray-900 focus-within:border-blue-500 transition">
          <input
            name="q"
            type="text"
            defaultValue={q ?? ""}
            placeholder="Search by name, capital or code…"
            className="flex-1 bg-transparent px-5 py-3 text-white placeholder-gray-500 outline-none"
          />
          <button
            type="submit"
            className="bg-blue-600 px-6 font-medium text-white transition hover:bg-blue-500"
          >
            Search
          </button>
        </div>
        {q && (
          <Link href="/country" className="mt-2 inline-block text-sm text-gray-500 hover:text-white">
            ← Clear search
          </Link>
        )}
      </form>

      {/* Country Grid */}
      {countries.length === 0 ? (
        <p className="text-gray-500">No countries found. Try a different search.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((country) => (
            <Link
              key={country.Code}
              href={`/country/${country.Code}`}
              className="group rounded-xl border border-gray-800 bg-gray-900/50 p-5 transition hover:border-blue-500/50 hover:bg-gray-800/50"
            >
              <div className="flex items-start justify-between">
                <h2 className="text-lg font-semibold text-white group-hover:text-blue-400 transition">
                  {country.Name}
                </h2>
                <span className="rounded bg-gray-800 px-2 py-0.5 text-xs font-mono text-gray-400">
                  {country.Code}
                </span>
              </div>
              <p className="mt-1 text-sm text-gray-500">Capital: {country.Capital}</p>
              <div className="mt-3 flex gap-4 text-xs text-gray-400">
                <span>Pop: {formatPopulation(country.Population)}</span>
                <span>Area: {formatArea(country.Area)} km²</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
