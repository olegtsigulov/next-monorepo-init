type EnvParam = undefined | string;

export const parseEnvParam = <T>(param: EnvParam, fallback: T = null as T): T => {
  if (!param) {
    return fallback;
  }

  try {
    if (typeof param === "string") {
      return JSON.parse(param);
    }
  } catch {
    // Ignore JSON parsing errors
  }

  return String(param) as T;
};
