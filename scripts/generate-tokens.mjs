import { readFile, writeFile } from "node:fs/promises";

const sourceUrl = new URL("../design-tokens/tokens.json", import.meta.url);
const outputUrl = new URL("../design-tokens/tokens.css", import.meta.url);
const tokens = JSON.parse(await readFile(sourceUrl, "utf8"));

function flatten(node, path = []) {
  if (!node || typeof node !== "object" || Array.isArray(node)) {
    return [];
  }

  return Object.entries(node).flatMap(([key, value]) => {
    if (value && typeof value === "object" && "$value" in value) {
      return [[`--${[...path, key].join("-")}`, value.$value]];
    }

    if (key.startsWith("$") || key === "meta") {
      return [];
    }

    return flatten(value, [...path, key]);
  });
}

const declarations = flatten(tokens)
  .map(([name, value]) => `  ${name}: ${value};`)
  .join("\n");

const css = `/* Generated from design-tokens/tokens.json. Do not edit directly. */\n:root {\n${declarations}\n}\n`;

await writeFile(outputUrl, css, "utf8");
