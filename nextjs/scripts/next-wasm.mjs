/*
 * Next.js'i yerel SWC derleyicisi (.node) yerine WebAssembly sürümüyle çalıştırır.
 * Windows Uygulama Denetimi gibi ilkeler yerel derleyiciyi engellediğinde kullanılır.
 * Kullanım: node scripts/next-wasm.mjs <dev|build|start> [diğer argümanlar]
 * Not: WASM derleyici Turbopack'i desteklemez, bu yüzden dev/build webpack ile çalışır.
 */
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const [command = "dev", ...rest] = process.argv.slice(2);

const wasmDir = path.dirname(require.resolve("@next/swc-wasm-nodejs/package.json"));
const nextBin = require.resolve("next/dist/bin/next");
const args = [nextBin, command, ...rest];
if (command === "dev" || command === "build") args.push("--webpack");

const child = spawn(process.execPath, args, {
  stdio: "inherit",
  // Next'in WASM derleyicisini bu klasörden yüklemesini sağlar
  env: { ...process.env, NEXT_TEST_WASM_DIR: wasmDir },
});

child.on("exit", (code) => process.exit(code ?? 0));
