// Eagerly resolves optional user-supplied assets (logos, portraits) and bundled imagery.
const sponsorModules = import.meta.glob('../assets/sponsors/**/*.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const guestModules = import.meta.glob('../assets/guests/*.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const bgModules = import.meta.glob('../assets/bg/*.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const openingMediaModules = import.meta.glob('../assets/{bg,opening}/*.{png,jpg,jpeg,webp,webm,mp4}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

function matchByStem(map: Record<string, string>, stem: string, preferRaster = false): string | null {
  const entries = Object.entries(map).filter(([path]) => {
    const file = path.split('/').pop() ?? '';
    const name = file.replace(/\.[^.]+$/, '').toLowerCase();
    return name === stem.toLowerCase();
  });
  if (entries.length === 0) return null;
  if (preferRaster) {
    const raster = entries.find(([path]) => /\.(png|webp|jpg|jpeg)$/i.test(path));
    if (raster) return raster[1];
  }
  return entries[0][1];
}

export function resolveSponsorLogo(assetKey: string): string | null {
  return matchByStem(sponsorModules, assetKey, true);
}

export function resolvePortrait(assetKey: string): string | null {
  return matchByStem(guestModules, assetKey, true);
}

export function resolveBrandLogo(name: 'rifah-logo.png' | 'rac-logo'): string | null {
  return matchByStem(bgModules, name, true);
}

export function resolveOpeningMedia(
  name:
    | 'handshake-desktop'
    | 'handshake-mobile'
    | 'handshake-animation-desktop'
    | 'handshake-animation-mobile'
): string | null {
  return matchByStem(openingMediaModules, name, false);
}
