import { getEnv, getEnvSync, setEnv } from "./ops.js";

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  if (args[0] === "get") {
    const name = args[1] ?? "";
    const value = await getEnv(name);
    process.stdout.write(`${name}=${value ?? ""}\n`);
  } else if (args[0] === "set") {
    const name = args[1] ?? "";
    const value = args[2] ?? "";
    setEnv(name, value);
    process.stdout.write(`set ${name}=${value}\n`);
  } else {
    console.error("usage: winenv get <name> | winenv set <name> <value>");
    process.exit(2);
  }
}

main().catch((err) => {
  console.error("winenv:", err);
  process.exit(1);
});
