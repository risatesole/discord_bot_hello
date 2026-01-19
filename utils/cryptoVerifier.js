// This file wraps your crypto library. You can replace `tweetnacl` with any other library later.
import nacl from "tweetnacl";
import { hexToUint8Array } from "./hexToUint8Array.js";

/**
 * Verifies a message signature using Ed25519.
 *
 * @param {string} message - The raw message to verify.
 * @param {string} signatureHex - Signature in hex format.
 * @param {string} publicKeyHex - Public key in hex format.
 * @returns {boolean} True if the signature is valid, false otherwise.
 */
export function verifySignature(message, signatureHex, publicKeyHex) {
  return nacl.sign.detached.verify(
    Buffer.from(message),
    hexToUint8Array(signatureHex),
    hexToUint8Array(publicKeyHex)
  );
}
