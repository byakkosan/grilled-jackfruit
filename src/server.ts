const server = Bun.serve({
  hostname: "localhost",
  port: 3000,
  routes: {
    "/": () => new Response(Bun.file("./public/index.html")),
    "/favicon.svg": () => new Response(Bun.file("./public/favicon.svg")),
    "/data.json": () => new Response(Bun.file("./public/data.json")),
    "/vault.js": async () => {
      const result = await Bun.build({
        entrypoints: ["./src/getVaultValue.ts"],
        target: "browser",
      });
      if (!result.success) return new Response("Build failed", { status: 500 });
      return new Response(result.outputs[0], {
        headers: { "Content-Type": "text/javascript" },
      });
    },
  },
});

console.log(`Server running at http://${server.hostname}:${server.port}`);