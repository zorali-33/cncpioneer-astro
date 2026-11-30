export function isGoogleVerificationDocument(relativePath, content) {
  return /^google[0-9a-f]{16}\.html$/.test(relativePath)
    && content.trim() === `google-site-verification: ${relativePath}`;
}
