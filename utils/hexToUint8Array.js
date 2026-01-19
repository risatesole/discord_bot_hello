/**
 * Converts a hexadecimal string into a Uint8Array of bytes.
 *
 * This is mainly used for cryptographic purposes. For example:
 * Discord sends request signatures as hex strings, but
 * crypto libraries typically require signatures in Uint8Array format.
 *
 * @param {string} hex - The hexadecimal string to convert. Can be null/undefined.
 * @returns {Uint8Array} A byte array representing the hex input. Returns an empty Uint8Array if input is falsy.
 *
 * @example
 * const hex = "4a656665"; // hex for 'Jefe'
 * const bytes = hexToUint8Array(hex);
 * console.log(bytes); // Uint8Array [ 74, 101, 102, 101 ]
 */
export function hexToUint8Array(hex) {
  if (!hex) return new Uint8Array(); // avoid undefined.match
  return new Uint8Array(hex.match(/.{1,2}/g).map((byte) => parseInt(byte, 16)));
}
