export function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing env var ${name}`);
  return value;
}

export function requiredNumberEnv(name: string): number {
  const value = Number(requiredEnv(name));
  if (Number.isNaN(value)) throw new Error(`Env var ${name} must be a number`);
  return value;
}

export function requiredSecretEnv(name: string, minLength: number): string {
  const value = requiredEnv(name);
  if (value.length < minLength) {
    throw new Error(`Env var ${name} must be at least ${minLength} characters`);
  }
  return value;
}

export function requiredPositiveIntegerEnv(name: string): number {
  const value = requiredNumberEnv(name);
  if (!Number.isInteger(value) || value <= 0) {
    throw new Error(`Env var ${name} must be a positive integer`);
  }
  return value;
}
