/**
 * Password Encryption Utility using Web Crypto API (SHA-256)
 * Encrypts user passwords into secure hex digests before storing.
 */

/**
 * Hashes a plain-text password using SHA-256.
 * @param {string} password - Plain text password
 * @returns {Promise<string>} Hexadecimal representation of the SHA-256 hash
 */
export async function hashPassword(password) {
  if (!password) return '';
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Compares a plain-text password against a stored hashed password.
 * @param {string} plainPassword 
 * @param {string} hashedPassword 
 * @returns {Promise<boolean>} True if password matches hash
 */
export async function verifyPassword(plainPassword, hashedPassword) {
  const hashOfInput = await hashPassword(plainPassword);
  return hashOfInput === hashedPassword;
}
