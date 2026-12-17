import { getVaultValue } from "./getVaultValue";

const server = Bun.serve({
  hostname: "localhost",
  port: 3000,
  routes: {
    "/": () => new Response(Bun.file("./public/index.html")),
    "/favicon.svg": () => new Response(Bun.file("./public/favicon.svg")),
    "/data.json": () => new Response(Bun.file("./public/data.json")),
    "/api/value": async () => {
      try {
        return Response.json({ value: await getVaultValue() });
      } catch {
        return new Response("Could not read vault value", { status: 500 });
      }
    },
  },
});

console.log(`Server running at http://${server.hostname}:${server.port}`);