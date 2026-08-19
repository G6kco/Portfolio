// status: "active" | "completed" | "planned" — shown as a badge on the Projects page.
export const projects = [
  {
    id: "prover",
    name: "Prover",
    tagline: "A zero-knowledge TOTP authenticator sync backend",
    description:
      "A backend that stores users' 2FA (TOTP) secrets so they can back them up and move between devices — without ever being able to read those secrets itself. Designed around a full threat model (database dumps, server compromise, credential stuffing) and an envelope-encryption key hierarchy, not just a CRUD API with a login screen.",
    highlights: [
      "Zero-knowledge storage: server never sees a plaintext secret, only opaque ciphertext",
      "Password-derived key split via HKDF into an auth key and an encryption key, so a compromised server still can't decrypt vault data",
      "Envelope encryption (Vault Key wrapped per-device) for instant password changes and multi-device sync",
      "AEAD (XChaCha20-Poly1305) with bound AAD to stop ciphertext swap/rollback attacks",
      "Reuse-detecting refresh token rotation to catch stolen sessions",
    ],
    stack: ["Go", "MongoDB", "Argon2id", "HKDF", "XChaCha20-Poly1305", "Ed25519 JWT"],
    featured: true,
    status: "active",
    githubUrl: "https://github.com/G6kco/Prover",
    writeupUrl: "#",
  },
];
