#!/usr/bin/env node
/*
 * Instalador de OpenSlab vía npm:
 *   npx github:gjordanp/openslab-releases            -> última versión, asistente normal
 *   npx github:gjordanp/openslab-releases --silent   -> instalación silenciosa
 *   npx github:gjordanp/openslab-releases --version 0.1.3
 *   npx github:gjordanp/openslab-releases --download-only
 *
 * Descarga el instalador (OpenSlab-Setup-x.y.z.exe) desde GitHub Releases de este repo
 * y lo ejecuta. Solo usa módulos de Node (sin dependencias).
 */
"use strict";

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawn } = require("node:child_process");
const { Readable } = require("node:stream");
const { pipeline } = require("node:stream/promises");

const REPO = "gjordanp/openslab-releases";
const UA = { "User-Agent": "openslab-installer", Accept: "application/vnd.github+json" };

function parseArgs(argv) {
  const o = { silent: false, downloadOnly: false, version: null, help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--silent" || a === "-s") o.silent = true;
    else if (a === "--download-only" || a === "-d") o.downloadOnly = true;
    else if (a === "--version" || a === "-v") o.version = (argv[++i] || "").replace(/^v/, "");
    else if (a === "--help" || a === "-h") o.help = true;
  }
  return o;
}

function fail(msg) {
  console.error(`\n✖ ${msg}`);
  process.exit(1);
}

async function getRelease(version) {
  const url = version
    ? `https://api.github.com/repos/${REPO}/releases/tags/v${version}`
    : `https://api.github.com/repos/${REPO}/releases/latest`;
  const r = await fetch(url, { headers: UA });
  if (r.status === 404) fail(version ? `No existe la versión ${version}.` : "No hay releases publicados.");
  if (!r.ok) fail(`GitHub respondió ${r.status} al consultar el release.`);
  return r.json();
}

async function download(asset, dest) {
  const r = await fetch(asset.browser_download_url, { headers: { "User-Agent": UA["User-Agent"] } });
  if (!r.ok || !r.body) fail(`No se pudo descargar ${asset.name} (HTTP ${r.status}).`);
  const total = Number(r.headers.get("content-length")) || asset.size || 0;
  let done = 0;
  let last = 0;
  const src = Readable.fromWeb(r.body);
  src.on("data", (chunk) => {
    done += chunk.length;
    const now = Date.now();
    if (total && (now - last > 200 || done === total)) {
      last = now;
      const pct = ((done / total) * 100).toFixed(0).padStart(3);
      process.stdout.write(`\r  Descargando ${asset.name}  ${pct}%  (${(done / 1048576).toFixed(1)} / ${(total / 1048576).toFixed(1)} MB)`);
    }
  });
  await pipeline(src, fs.createWriteStream(dest));
  process.stdout.write("\n");
  if (total && fs.statSync(dest).size !== total) fail("La descarga quedó incompleta. Intenta de nuevo.");
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(`OpenSlab installer

Uso: npx github:${REPO} [opciones]

  --silent, -s          Instalación silenciosa (sin asistente)
  --version, -v X.Y.Z   Instala una versión específica
  --download-only, -d   Solo descarga el instalador y muestra la ruta
  --help, -h            Muestra esta ayuda`);
    return;
  }
  if (process.platform !== "win32" && !opts.downloadOnly) fail("OpenSlab es para Windows (usa --download-only para solo descargar).");
  if (typeof fetch !== "function") fail("Se requiere Node.js 18 o superior.");

  console.log("OpenSlab installer");
  const rel = await getRelease(opts.version);
  const asset = (rel.assets || []).find((a) => /^OpenSlab-Setup-.*\.exe$/i.test(a.name));
  if (!asset) fail(`El release ${rel.tag_name} no tiene instalador para Windows.`);
  console.log(`  Versión: ${rel.tag_name}`);

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "openslab-"));
  const dest = path.join(dir, asset.name);
  await download(asset, dest);

  if (opts.downloadOnly) {
    console.log(`✔ Instalador descargado en:\n  ${dest}`);
    return;
  }

  console.log(opts.silent ? "  Instalando en modo silencioso…" : "  Abriendo el asistente de instalación…");
  const child = spawn(dest, opts.silent ? ["/S"] : [], { stdio: "ignore", windowsHide: false });
  child.on("error", (e) => fail(`No se pudo ejecutar el instalador: ${e.message}`));
  child.on("exit", (code) => {
    try {
      fs.rmSync(dir, { recursive: true, force: true });
    } catch {
      /* el instalador puede seguir usando el archivo */
    }
    if (code === 0) console.log(`✔ OpenSlab ${rel.tag_name.replace(/^v/, "")} instalado.`);
    else fail(`El instalador terminó con código ${code}.`);
  });
}

main().catch((e) => fail(e && e.message ? e.message : String(e)));
