/* Joystick Go Store — shared AVIF artwork encoder (used by the upload page and the admin).
 * Exposes window.JGSImageAVIF.fromCanvas(canvas) and fromBlob(file, { width, height, cover }).
 * cover: true fills the target size and crops the centre; default fits inside it. */
(function () {
    "use strict";
    const PACKAGE_ROOT = "https://cdn.jsdelivr.net/npm/@jsquash/avif@2.1.1";
    const MODULE_URL = "https://esm.sh/@jsquash/avif@2.1.1/encode.js";
    const ENCODE_OPTIONS = Object.freeze({ lossless: true, subsample: 3, qualityAlpha: -1, speed: 6, bitDepth: 8 });
    let encoderPromise = null, encodeWorker = null, encodeWorkerFailed = false, encodeJobSeq = 0;
    const encodeJobs = new Map();
    async function getEncoder() {
        if (!encoderPromise) {
            encoderPromise = (async () => {
                const module = await (import(MODULE_URL));
                if (typeof module.init === "function") {
                    await module.init({ locateFile: path => `${PACKAGE_ROOT}/codec/enc/${path.split("/").pop()}` });
                }
                const encode = module.default || module.encode;
                if (typeof encode !== "function")
                    throw new Error("AVIF encoder did not load.");
                return encode;
            })().catch(error => { encoderPromise = null; throw error; });
        }
        return encoderPromise;
    }
    function getEncodeWorker() {
        if (encodeWorker || encodeWorkerFailed)
            return encodeWorker;
        try {
            const source = [
                `import * as codec from ${JSON.stringify(MODULE_URL)};`,
                `const PACKAGE_ROOT = ${JSON.stringify(PACKAGE_ROOT)};`,
                `let ready = null;`,
                `function load() {`,
                `  if (!ready) ready = (async () => {`,
                `    if (typeof codec.init === "function") await codec.init({ locateFile: path => PACKAGE_ROOT + "/codec/enc/" + path.split("/").pop() });`,
                `    const encode = codec.default || codec.encode;`,
                `    if (typeof encode !== "function") throw new Error("AVIF encoder did not load.");`,
                `    return encode;`,
                `  })();`,
                `  return ready;`,
                `}`,
                `self.onmessage = async (event) => {`,
                `  const { id, width, height, pixels, options } = event.data;`,
                `  try {`,
                `    const encode = await load();`,
                `    const buffer = await encode(new ImageData(new Uint8ClampedArray(pixels), width, height), options);`,
                `    self.postMessage({ id, buffer }, [buffer]);`,
                `  } catch (error) {`,
                `    self.postMessage({ id, error: String((error && error.message) || error) });`,
                `  }`,
                `};`
            ].join("\n");
            const url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
            const worker = new Worker(url, { type: "module" });
            encodeWorker = worker;
            worker.onmessage = event => { const job = encodeJobs.get(event.data.id); if (!job)
                return; encodeJobs.delete(event.data.id); if (event.data.error)
                job.reject(new Error(event.data.error));
            else
                job.resolve(event.data.buffer); };
            worker.onerror = () => { encodeWorkerFailed = true; encodeWorker = null; encodeJobs.forEach(job => job.reject(new Error("Encoder worker stopped."))); encodeJobs.clear(); worker.terminate(); };
        }
        catch (_) {
            encodeWorker = null;
            encodeWorkerFailed = true;
        }
        return encodeWorker;
    }
    function encodeInWorker(imageData) {
        const worker = getEncodeWorker();
        if (!worker)
            return Promise.reject(new Error("Encoder worker unavailable."));
        const id = ++encodeJobSeq, pixels = imageData.data.buffer;
        return new Promise((resolve, reject) => {
            encodeJobs.set(id, { resolve, reject });
            worker.postMessage({ id, width: imageData.width, height: imageData.height, pixels, options: ENCODE_OPTIONS }, [pixels]);
        });
    }
    async function encodeCanvas(canvas) {
        if (!canvas || !canvas.width || !canvas.height)
            throw new Error("The image is empty.");
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context)
            throw new Error("Could not read the selected image.");
        let buffer = null;
        try {
            buffer = await encodeInWorker(context.getImageData(0, 0, canvas.width, canvas.height));
        }
        catch (_) {
            buffer = null;
        }
        if (!buffer) {
            try {
                const encode = await getEncoder();
                buffer = await encode(context.getImageData(0, 0, canvas.width, canvas.height), ENCODE_OPTIONS);
            }
            catch (_) {
                buffer = null;
            }
        }
        if (buffer) {
            const blob = new Blob([buffer], { type: "image/avif" });
            if (blob.size)
                return blob;
        }
        const toBlob = type => new Promise(resolve => canvas.toBlob(resolve, type, 1));
        const avif = await toBlob("image/avif");
        if (avif && avif.size && /avif/.test(avif.type))
            return avif;
        throw new Error("AVIF encoder unavailable. Check your connection and try again.");
    }
    async function decodeBlob(blob) {
        if (!(blob instanceof Blob) || !blob.size)
            throw new Error("Choose a valid image file.");
        if (typeof createImageBitmap === "function")
            return createImageBitmap(blob);
        return new Promise((resolve, reject) => { const url = URL.createObjectURL(blob); const image = new Image; image.onload = () => { URL.revokeObjectURL(url); resolve(image); }; image.onerror = () => { URL.revokeObjectURL(url); reject(new Error("Could not open the selected image.")); }; image.src = url; });
    }
    async function fromBlob(blob, options = {}) {
        if (!(blob instanceof Blob) || !blob.size)
            throw new Error("Choose a valid image file.");
        const hasTarget = Number(options.width) > 0 || Number(options.height) > 0;
        if (blob.type === "image/avif" && !hasTarget && options.forceReencode !== true)
            return blob;
        const image = await decodeBlob(blob);
        try {
            const sourceWidth = image.width || image.naturalWidth;
            const sourceHeight = image.height || image.naturalHeight;
            const maxWidth = Number(options.width) > 0 ? Math.round(Number(options.width)) : sourceWidth;
            const maxHeight = Number(options.height) > 0 ? Math.round(Number(options.height)) : sourceHeight;
            const coverFit = options.cover === true && hasTarget;
            const scale = hasTarget
                ? (coverFit ? Math.max(maxWidth / sourceWidth, maxHeight / sourceHeight) : Math.min(maxWidth / sourceWidth, maxHeight / sourceHeight, 1))
                : 1;
            const width = Math.max(1, Math.round(sourceWidth * scale));
            const height = Math.max(1, Math.round(sourceHeight * scale));
            const canvas = document.createElement("canvas");
            canvas.width = hasTarget ? maxWidth : sourceWidth;
            canvas.height = hasTarget ? maxHeight : sourceHeight;
            const context = canvas.getContext("2d", { willReadFrequently: true });
            if (!context)
                throw new Error("Could not prepare the selected image.");
            context.clearRect(0, 0, canvas.width, canvas.height);
            context.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
            return await encodeCanvas(canvas);
        }
        finally {
            if (typeof image.close === "function")
                image.close();
        }
    }
    window.JGSImageAVIF = Object.freeze({ fromCanvas: encodeCanvas, fromBlob });
})();
