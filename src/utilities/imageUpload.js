/**
 * Image uploads from the dashboards.
 *
 *  - Any image up to MAX_IMAGE_MB (20 MB, the API's default UPLOAD_MAX_MB) may be
 *    picked; a bigger one is refused here with a clear message, before upload.
 *  - Raster images are compressed in the browser before they are sent
 *    (compressForUpload). SVG and GIF are sent as they are (vector / animation).
 *  - The API checks the size and the real file type again (413 / 415).
 */
import imageCompression from "browser-image-compression";

export const MAX_IMAGE_MB = 20;
export const MAX_IMAGE_BYTES = MAX_IMAGE_MB * 1024 * 1024;
export const IMAGE_TOO_LARGE_MESSAGE = `Image must be ${MAX_IMAGE_MB} MB or smaller.`;

export const isImageTooLarge = (file) => Boolean(file) && file.size > MAX_IMAGE_BYTES;

const KEEP_AS_IS = /^image\/(svg\+xml|gif)$/i;

/**
 * Compresses a picked image when it is bigger than maxSizeMB or wider/taller
 * than maxWidthOrHeight would allow. Keeps the file name and type (PNG stays
 * PNG, so transparency is kept). Falls back to the original file if the
 * browser cannot compress it.
 */
export const compressForUpload = async (file, { maxSizeMB = 1, maxWidthOrHeight = 1920 } = {}) => {
  if (!file || KEEP_AS_IS.test(file.type || "")) return file;
  if (file.size <= maxSizeMB * 1024 * 1024) return file;
  try {
    // No web worker: the library's worker loads its code from cdn.jsdelivr.net,
    // which the Content-Security-Policy does not allow.
    const out = await imageCompression(file, { maxSizeMB, maxWidthOrHeight, useWebWorker: false });
    return new File([out], file.name, { type: out.type || file.type });
  } catch (e) {
    return file;
  }
};

/** The message for a failed upload, from the API answer when it has one. */
export const uploadErrorText = (error) => {
  const status = error?.response?.status;
  if (status === 413) return error?.response?.data?.message || IMAGE_TOO_LARGE_MESSAGE;
  if (status === 415) return error?.response?.data?.message || "Images must be JPEG, PNG, WebP or GIF.";
  return error?.response?.data?.message || "The image could not be uploaded.";
};
