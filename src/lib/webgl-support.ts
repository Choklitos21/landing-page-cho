/** True when WebGL runs on a real GPU rather than slow software rendering. */
export function hasFastWebgl(canvas: HTMLCanvasElement | OffscreenCanvas): boolean {
  try {
    const gl = canvas.getContext("webgl", {
      failIfMajorPerformanceCaveat: true,
    }) as WebGLRenderingContext | null;
    if (!gl) return false;

    // Some browsers do not report software renderers as a caveat.
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return !/swiftshader|llvmpipe|software|basic render/i.test(renderer);
  } catch {
    return false;
  }
}
