export interface EnvResult {
  value: string | undefined;
}

/** Read a process environment variable. */
export async function getEnv(name: string): Promise<string | undefined> {
  return process.env[name];
}

/** Set a process environment variable (propagates to subsequently spawned children). */
export function setEnv(name: string, value: string): void {
  process.env[name] = value;
}

/** Read a process environment variable synchronously. */
export function getEnvSync(name: string): string | undefined {
  return process.env[name];
}
