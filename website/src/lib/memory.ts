/**
 * Memory arithmetic for the home page demonstration and the
 * /research/memory-estimates/ note. These are estimates from bytes per
 * parameter, not measurements of any Ennoia model.
 */

/** Bytes per parameter for model weights in each numerical format. */
export const formats = [
  { id: 'fp32', label: 'FP32', bits: 32, note: '32-bit floating point' },
  { id: 'bf16', label: 'BF16', bits: 16, note: '16-bit brain floating point' },
  { id: 'fp8', label: 'FP8', bits: 8, note: '8-bit floating point' },
  // 4-bit integers plus one 16-bit scale for every group of 128 weights
  { id: 'int4', label: 'INT4', bits: 4 + 16 / 128, note: '4-bit integers, one 16-bit scale per 128 weights' },
] as const;

/**
 * Training state per parameter for Adam with mixed precision
 * (Rajbhandari et al., 2020, "ZeRO"): 16 bytes before activations.
 */
export const trainingState = [
  { id: 'weights', label: 'BF16 weights', bytes: 2 },
  { id: 'grads', label: 'BF16 gradients', bytes: 2 },
  { id: 'master', label: 'FP32 master weights', bytes: 4 },
  { id: 'm', label: 'Adam first moment', bytes: 4 },
  { id: 'v', label: 'Adam second moment', bytes: 4 },
] as const;

/** Device memory sizes used for comparison, in binary gigabytes as sold. */
export const devices = [8, 16, 24, 48, 80] as const;

/** Parameter counts offered by the slider, in billions. */
export const sizes = [0.1, 0.2, 0.3, 0.5, 0.7, 1, 1.5, 2, 3, 4, 7, 8, 13, 14, 30, 34, 70, 120, 180, 405, 700, 1000] as const;
export const defaultSize = 7;

const GiB = 2 ** 30;
const BILLION = 1e9;

/** Bytes for a parameter count (in billions) at a given bytes per parameter. */
export const bytesFor = (billions: number, bytesPerParam: number) => billions * BILLION * bytesPerParam;

/** Decimal gigabytes (1 GB = 10^9 bytes), formatted for display. */
export function formatGB(bytes: number) {
  const gb = bytes / 1e9;
  const digits = gb < 10 ? 1 : 0;
  return `${gb.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })} GB`;
}

/** The smallest listed device memory that holds the bytes, or a multiple of the largest. */
export function fitsIn(bytes: number) {
  const d = devices.find((size) => bytes <= size * GiB);
  if (d) return `${d} GB`;
  const largest = devices[devices.length - 1];
  return `${Math.ceil(bytes / (largest * GiB))} × ${largest} GB`;
}

/** "7B", "500M", "1T" */
export function formatParams(billions: number) {
  if (billions >= 1000) return `${billions / 1000}T`;
  if (billions < 1) return `${Math.round(billions * 1000)}M`;
  return `${billions}B`;
}

/** "7 billion parameters" for assistive technology. */
export function spokenParams(billions: number) {
  if (billions >= 1000) return `${billions / 1000} trillion parameters`;
  if (billions < 1) return `${Math.round(billions * 1000)} million parameters`;
  return `${billions} billion parameters`;
}

export const trainingBytesPerParam = trainingState.reduce((sum, s) => sum + s.bytes, 0);
