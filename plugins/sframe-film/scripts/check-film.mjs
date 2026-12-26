import { join } from "node:path";

function requireFilm(condition, message) {
  if (!condition) throw new Error(message);
}

async function checkFilm(directory) {
  requireFilm(directory, "Usage: bun check-film.mjs clips/comp/<id>");
  const pin = await Bun.file(new URL("../references/film-importmap.json", import.meta.url)).json();
  const url = pin.imports["sframe-film-sdk"];
  let mapText = "";
  let maps = 0;
  let entries = 0;
  let surfaces = 0;
  let hosts = 0;
  const html = await Bun.file(join(directory, "index.html")).text();
  new HTMLRewriter()
    .on("head script[data-sframe-sdk]", { element() { hosts++; } })
    .on('head script[type="importmap"]', {
      element() {
        requireFilm(!entries, "Place the import map before the entry");
        maps++;
      },
      text(chunk) { mapText += chunk.text; },
    })
    .on("script[data-clip-entry]", {
      element(script) {
        requireFilm(script.getAttribute("type") === "module" &&
          ["./animation.js", "animation.js"].includes(script.getAttribute("src")), "Invalid Film entry");
        entries++;
      },
    })
    .on("canvas[data-film-surface]", { element() { surfaces++; } })
    .transform(html);
  requireFilm(hosts === 1 && maps === 1 && entries === 1 && surfaces === 1,
    "Expected one Clip SDK host, import map, module entry and Film canvas");
  const map = JSON.parse(mapText);
  requireFilm(map.imports?.["sframe-film-sdk"] === url && map.integrity?.[url] === pin.integrity[url],
    "Missing or mismatched Film SDK URL or integrity");
  const source = await Bun.file(join(directory, "animation.js")).text();
  const parser = new Bun.Transpiler({ loader: "js", treeShaking: true, trimUnusedImports: true });
  const code = parser.transformSync(source);
  const imports = parser.scanImports(code);
  requireFilm(imports.some(item => item.kind === "import-statement" && item.path === "sframe-film-sdk"),
    "Missing or unused sframe-film-sdk import in animation.js");
  for (const method of ["mountFilm", "renderAt", "inspectRegion", "dispose"]) {
    requireFilm(new RegExp("\\b" + method + "\\s*\\(").test(code), "Missing Film entry call " + method);
  }
  return { directory, sdk: url, check: "static" };
}

try {
  console.log(JSON.stringify(await checkFilm(process.argv[2])));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
