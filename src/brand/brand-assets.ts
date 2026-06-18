export type BrandAssetKey =
  | "logoHorizontal"
  | "logoMark"
  | "logoLight"
  | "logoDark"
  | "appIcon";

export const brandAssets: Record<BrandAssetKey, string | null> = {
  logoHorizontal: "/Upload/logo.webp",
  logoMark: "/Upload/favifooter.png",
  logoLight: null,
  logoDark: null,
  appIcon: "/Upload/favifooter.png",
};

export const productAssets = {
  washer: "/Upload/BCT Hard mount washer advantages 2.webp",
  stackedDryer: "/Upload/BTT stacked tumble dryer 1.webp",
} as const;

export const missingBrandAssets = Object.entries(brandAssets)
  .filter(([, path]) => path === null)
  .map(([key]) => key as BrandAssetKey);
