type AssetLike = string | { src: string };

const toSrc = (asset: AssetLike) => (typeof asset === 'string' ? asset : asset.src);

export const preferDevAsset = (devAsset: AssetLike, publicPath: string) =>
  import.meta.env.DEV ? toSrc(devAsset) : publicPath;
