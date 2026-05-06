import initSqlJs from 'sql.js';

export interface Country {
  Name: string;
  Code: string;
  Capital: string;
  Province: string;
  Area: number;
  Population: number;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let db: any;

const ready: Promise<void> = initSqlJs().then((SQL: any) => {
  db = new SQL.Database();

  db.exec(`
    CREATE TABLE IF NOT EXISTS country (
      Name TEXT NOT NULL,
      Code TEXT PRIMARY KEY,
      Capital TEXT,
      Province TEXT,
      Area REAL,
      Population INTEGER
    );

    INSERT INTO country VALUES ('Germany', 'D', 'Berlin', 'Berlin', 357022, 83240000);
    INSERT INTO country VALUES ('Austria', 'A', 'Vienna', 'Wien', 83879, 9006400);
    INSERT INTO country VALUES ('Switzerland', 'CH', 'Bern', 'Bern', 41285, 8654600);
    INSERT INTO country VALUES ('France', 'F', 'Paris', 'Ile-de-France', 640679, 67390000);
    INSERT INTO country VALUES ('Italy', 'I', 'Rome', 'Lazio', 301340, 60462000);
    INSERT INTO country VALUES ('Spain', 'E', 'Madrid', 'Madrid', 505990, 46755000);
    INSERT INTO country VALUES ('United Kingdom', 'GB', 'London', 'England', 243610, 67886000);
    INSERT INTO country VALUES ('United States', 'USA', 'Washington', 'D.C.', 9833520, 331900000);
    INSERT INTO country VALUES ('Canada', 'CDN', 'Ottawa', 'Ontario', 9984670, 38005000);
    INSERT INTO country VALUES ('Brazil', 'BR', 'Brasilia', 'Distrito Federal', 8515770, 212600000);
    INSERT INTO country VALUES ('Japan', 'J', 'Tokyo', 'Tokyo', 377975, 126476000);
    INSERT INTO country VALUES ('China', 'CN', 'Beijing', 'Beijing', 9596960, 1411780000);
    INSERT INTO country VALUES ('India', 'IND', 'New Delhi', 'Delhi', 3287260, 1380000000);
    INSERT INTO country VALUES ('Australia', 'AUS', 'Canberra', 'ACT', 7692020, 25690000);
    INSERT INTO country VALUES ('Turkey', 'TR', 'Ankara', 'Ankara', 783562, 84340000);
    INSERT INTO country VALUES ('Sweden', 'S', 'Stockholm', 'Stockholm', 450295, 10380000);
    INSERT INTO country VALUES ('Norway', 'N', 'Oslo', 'Oslo', 323802, 5421000);
    INSERT INTO country VALUES ('Netherlands', 'NL', 'Amsterdam', 'Noord-Holland', 41543, 17440000);
    INSERT INTO country VALUES ('Poland', 'PL', 'Warsaw', 'Mazowieckie', 312696, 37840000);
    INSERT INTO country VALUES ('Portugal', 'P', 'Lisbon', 'Lisboa', 92090, 10196000);
    INSERT INTO country VALUES ('Greece', 'GR', 'Athens', 'Attiki', 131957, 10720000);
    INSERT INTO country VALUES ('South Korea', 'ROK', 'Seoul', 'Seoul', 100210, 51780000);
    INSERT INTO country VALUES ('Argentina', 'RA', 'Buenos Aires', 'Buenos Aires', 2780400, 45380000);
    INSERT INTO country VALUES ('Mexico', 'MEX', 'Mexico City', 'Distrito Federal', 1964375, 128900000);
    INSERT INTO country VALUES ('Egypt', 'ET', 'Cairo', 'Cairo', 1001450, 102300000);
  `);
});

export async function getAllCountries(): Promise<Country[]> {
  await ready;
  const stmt = db.prepare('SELECT * FROM country ORDER BY Name');
  const rows: Country[] = [];
  while (stmt.step()) rows.push(stmt.getAsObject() as Country);
  stmt.free();
  return rows;
}

export async function getCountryByCode(code: string): Promise<Country | null> {
  await ready;
  const stmt = db.prepare('SELECT * FROM country WHERE Code = ?');
  stmt.bind([code]);
  if (stmt.step()) {
    const country = stmt.getAsObject() as Country;
    stmt.free();
    return country;
  }
  stmt.free();
  return null;
}

export async function searchCountries(query: string): Promise<Country[]> {
  await ready;
  const pattern = `%${query}%`;
  const stmt = db.prepare(
    'SELECT * FROM country WHERE Name LIKE ? OR Capital LIKE ? OR Code LIKE ? ORDER BY Name'
  );
  stmt.bind([pattern, pattern, pattern]);
  const rows: Country[] = [];
  while (stmt.step()) rows.push(stmt.getAsObject() as Country);
  stmt.free();
  return rows;
}

export function formatPopulation(pop: number): string {
  if (pop >= 1_000_000_000) return (pop / 1_000_000_000).toFixed(1) + 'B';
  if (pop >= 1_000_000) return (pop / 1_000_000).toFixed(1) + 'M';
  if (pop >= 1_000) return (pop / 1_000).toFixed(0) + 'K';
  return pop.toString();
}

export function formatArea(area: number): string {
  return new Intl.NumberFormat('en-US').format(area);
}
