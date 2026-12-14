/**
 * Central environment access.
 *
 * Values are exposed through getters so a missing variable only throws when
 * the code path that needs it actually runs (schema/seed scripts do not need
 * storage credentials, the public API does not need AUTH_SECRET, etc.).
 */

function required(name) {
  const value = process.env[name];
  if (!value) throw new Error(`[env] Missing required environment variable: ${name}`);
  return value;
}

export const env = {
  get databaseUrl() {
    return required("DATABASE_URL");
  },

  get authSecret() {
    return required("AUTH_SECRET");
  },

  get siteUrl() {
    return (process.env.PUBLIC_SITE_URL || "http://localhost:5173").replace(/\/$/, "");
  },

  get isProduction() {
    return process.env.NODE_ENV === "production";
  },

  storage: {
    get endpoint() {
      return required("STORAGE_ENDPOINT").replace(/\/$/, "");
    },
    get region() {
      return process.env.STORAGE_REGION || "us-east-1";
    },
    get accessKeyId() {
      return required("STORAGE_ACCESS_KEY_ID");
    },
    get secretAccessKey() {
      return required("STORAGE_SECRET_ACCESS_KEY");
    },
    get bucket() {
      return process.env.STORAGE_BUCKET || "ashray-media";
    },
  },
};
