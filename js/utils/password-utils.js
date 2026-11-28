// Generates a cryptographically secure temporary password.
// Uses rejection sampling to avoid modulo bias.
function generateTempPassword() {
  var chars  = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
  var limit  = 256 - (256 % chars.length);
  var length = 14;
  var result;

  do {
    result = '';
    while (result.length < length) {
      var bytes = new Uint8Array(length);
      window.crypto.getRandomValues(bytes);
      for (var i = 0; i < bytes.length && result.length < length; i++) {
        if (bytes[i] < limit) {
          result += chars.charAt(bytes[i] % chars.length);
        }
      }
    }
  } while (!/[A-Z]/.test(result) || !/[a-z]/.test(result) || !/[0-9]/.test(result));

  return result + '@';
}