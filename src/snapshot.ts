import { getVaultValue } from "./getVaultValue";

const file = Bun.file("./public/data.json");
const rows = (await file.exists()) ? await file.json() : [];

const value = Number(await getVaultValue());
const observedAt = new Date().toISOString();
const time = observedAt.slice(0, 10);

const updated = rows.filter((row: { time: string }) => row.time !== time);
updated.push({ time, value, observedAt });
updated.sort((a: { time: string }, b: { time: string }) => a.time.localeCompare(b.time));

await Bun.write(file, JSON.stringify(updated, null, 2) + "\n");
