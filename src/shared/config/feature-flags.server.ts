import { featureFlags, FeatureFlag } from "@/shared/config/feature-flags";

function parseBoolean(value: string | undefined): boolean | undefined {
  if (value === undefined) return undefined;

  return value === "true";
}

export function getFeatureFlag(flag: FeatureFlag): boolean {
  const envKey = `FEATURE_${flag.toUpperCase()}`;

  const envValue = parseBoolean(process.env[envKey]);

  if (typeof envValue === "boolean") {
    return envValue;
  }

  return featureFlags[flag];
}
