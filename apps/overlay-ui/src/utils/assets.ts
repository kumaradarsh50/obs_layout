export const assetPath = (fileName: string) => `/assets/${fileName}`;

export const optionalAssetsEnabled =
  import.meta.env.VITE_ENABLE_OPTIONAL_ASSETS === 'true';

export const overlayAssets = {
  logo: assetPath('miss-evil-logo.png'),
  startingBackground: assetPath('starting-bg.png'),
  liveCharacter: assetPath('live-right-character.png'),
  lightning: assetPath('lightning-overlay.webm'),
  particles: assetPath('particles.webm'),
  frame: assetPath('frame-gold-blue.png'),
};

export const startingAssets = {
  background: assetPath('starting/bg-cinematic.png'),
  warrior: assetPath('starting/left-warrior.png'),
  pegasus: assetPath('starting/right-pegasus.png'),
  logo: assetPath('starting/miss-evil-logo.png'),
  mascot: assetPath('starting/mascot-logo.png'),
  lightning: assetPath('starting/lightning-overlay.png'),
  frame: assetPath('starting/gold-frame.svg'),
  helmetIcon: assetPath('starting/icon-helmet.svg'),
  pegasusIcon: assetPath('starting/icon-pegasus.svg'),
  crownIcon: assetPath('starting/icon-crown.svg'),
};
