export type BrandAssetKey =
  | "logoHorizontal"
  | "logoMark"
  | "logoLight"
  | "logoDark"
  | "appIcon";

export const brandAssets: Record<BrandAssetKey, string | null> = {
  logoHorizontal: null,
  logoMark: null,
  logoLight: null,
  logoDark: null,
  appIcon: null,
};

export const missingBrandAssets = Object.entries(brandAssets)
  .filter(([, path]) => path === null)
  .map(([key]) => key as BrandAssetKey);
