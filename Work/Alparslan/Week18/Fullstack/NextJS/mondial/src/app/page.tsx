import Link from "next/link";
import { getAllCountries, formatPopulation } from "@/lib/db";

export default async function Home() {
  const countries = await getAllCountries();
  const totalPop = countries.reduce((sum, c) => sum + c.Population, 0);
  const totalArea = countries.reduce((sum, c) => sum + c.Area, 0);

  return (
    <div className="py-20">
      {/* Hero */}
      <section className="mb-20 text-center">
        <h1 className="mb-4 text-5xl font-bold tracking-tight sm:text-6xl">
          Explore the <span className="text-blue-500">World</span>
        </h1>
        <p className="mx-auto mb-10 max-w-xl text-lg text-gray-400">
          Browse countries, capitals, populations and geographic data — powered by
          Next.js 15 server components and an in-memory SQLite database.
        </p>

        {/* Search */}
        <form action="/country" method="GET" className="mx-auto max-w-md">
          <div className="flex overflow-hidden rounded-xl border border-gray-700 bg-gray-900 focus-within:border-blue-500 transition">
            <input
              name="q"
              type="text"
              placeholder="Search countries or capitals…"
              className="flex-1 bg-transparent px-5 py-3 text-white placeholder-gray-500 outline-none"
            />
            <button
              type="submit"
              className="bg-blue-600 px-6 font-medium text-white transition hover:bg-blue-500"
            >
              Search
            </button>
          </div>
        </form>
      </section>

      {/* Stats */}
      <section className="mb-16 grid grid-cols-3 gap-4 text-center">
        <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-6">
          <p className="text-3xl font-bold text-blue-400">{countries.length}</p>
          <p className="mt-1 text-sm text-gray-500">Countries</p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-6">
          <p className="text-3xl font-bold text-blue-400">{formatPopulation(totalPop)}</p>
          <p className="mt-1 text-sm text-gray-500">Total Population</p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-6">
          <p className="text-3xl font-bold text-blue-400">{formatPopulation(totalArea)}</p>
          <p className="mt-1 text-sm text-gray-500">km² Total Area</p>
        </div>
      </section>

      {/* Featured Countries */}
      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Featured Countries</h2>
          <Link href="/country" className="text-sm text-blue-500 hover:text-blue-400">
            View all →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {countries.slice(0, 6).map((country) => (
            <Link
              key={country.Code}
              href={`/country/${country.Code}`}
              className="group rounded-xl border border-gray-800 bg-gray-900/50 p-5 transition hover:border-blue-500/50 hover:bg-gray-800/50"
            >
              <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition">
                {country.Name}
              </h3>
              <p className="mt-1 text-sm text-gray-500">Capital: {country.Capital}</p>
              <div className="mt-3 flex gap-4 text-xs text-gray-400">
                <span>Pop: {formatPopulation(country.Population)}</span>
                <span>Area: {new Intl.NumberFormat().format(country.Area)} km²</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
