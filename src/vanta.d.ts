declare module "vanta/dist/vanta.globe.min" {
  interface VantaEffect {
    destroy: () => void;
  }

  /**
   * The UMD build wraps its export in an extra `default` key:
   * module.exports = { default: GLOBE } — hence the double default.
   */
  const vantaGlobe: { default: (params: Record<string, unknown>) => VantaEffect };
  export default vantaGlobe;
}

declare global {
  interface Window {
    THREE?: unknown;
  }
}
