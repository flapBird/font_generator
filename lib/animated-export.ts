import { drawLettering, fps, formats, fontSpec, type Lettering } from './animated-lettering';

type EncoderLibrary = typeof import('h264-mp4-encoder');
let encoderLibrary: Promise<EncoderLibrary> | undefined;

// The upstream browser build is a standalone script containing its own WASM.
function loadVideoEncoder() {
  if (!encoderLibrary) {
    encoderLibrary = new Promise<EncoderLibrary>((resolve, reject) => {
      const script = document.createElement('script');
      script.src = new URL('h264-mp4-encoder/embuild/dist/h264-mp4-encoder.web.js', import.meta.url).href;
      script.onload = () => {
        const library = (window as Window & { HME?: EncoderLibrary }).HME;
        if (library) resolve(library);
        else reject(new Error('Video encoder unavailable'));
      };
      script.onerror = () => reject(new Error('Video encoder failed to load'));
      document.head.appendChild(script);
    }).catch(error => { encoderLibrary = undefined; throw error; });
  }
  return encoderLibrary;
}

export async function encodeLettering(settings: Lettering, format: 'gif' | 'mp4', signal: AbortSignal, progress: (frame: number) => void) {
  const canvas = document.createElement('canvas');
  const [frameWidth, frameHeight] = formats[settings.format];
  await document.fonts.load(fontSpec(settings.face, 48), settings.text);
  signal.throwIfAborted();
  canvas.width = frameWidth;
  canvas.height = frameHeight;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Canvas unavailable');
  const gifLibrary = format === 'gif' ? await import('gifenc') : undefined;
  const gif = gifLibrary?.GIFEncoder();
  const video = format === 'mp4' ? await (await loadVideoEncoder()).createH264MP4Encoder() : undefined;
  try {
    if (video) {
      video.width = frameWidth;
      video.height = frameHeight;
      video.frameRate = fps;
      video.initialize();
    }
    const frames = fps * settings.seconds;
    for (let i = 0; i < frames; i++) {
      signal.throwIfAborted();
      drawLettering(ctx, settings, i / frames);
      const pixels = ctx.getImageData(0, 0, frameWidth, frameHeight).data;
      if (gif && gifLibrary) {
        const palette = gifLibrary.quantize(pixels, 128);
        gif.writeFrame(gifLibrary.applyPalette(pixels, palette), frameWidth, frameHeight, { palette, repeat: 0, delay: 1000 / fps });
      } else {
        video!.addFrameRgba(pixels);
      }
      progress(Math.round(100 * (i + 1) / frames));
      await new Promise(resolve => setTimeout(resolve, 0));
    }
    signal.throwIfAborted();
    if (gif) {
      gif.finish();
      return new Blob([gif.bytes()], { type: 'image/gif' });
    }
    video!.finalize();
    return new Blob([new Uint8Array(video!.FS.readFile(video!.outputFilename))], { type: 'video/mp4' });
  } finally {
    video?.delete();
  }
}
