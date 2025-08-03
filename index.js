const p = 5, q = 11;
const n = p * q;         
const phi = (p - 1) * (q - 1); 
const e = 3;             
const d = 27;            

function encrypt(msg) {
  return Math.pow(msg, e) % n;
}

function decrypt(cipher) {
  return Math.pow(cipher, d) % n;
}

const message = 7;
const encrypted = encrypt(message);
const decrypted = decrypt(encrypted);

console.log("Message:", message);
console.log("Encrypted:", encrypted);
console.log("Decrypted:", decrypted);
