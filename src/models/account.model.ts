/**
 * Demo accounts. They live in the visitor's own browser and are never sent anywhere:
 * the academy's real accounts and payments stay on hasforall.com. To connect a real
 * service later, replace the four functions at the end and keep the views as they are.
 */
export type Account = { name: string; email: string };
export type AccountFields = "name" | "email" | "password";
export type AccountErrors = Partial<Record<AccountFields, string>>;

type Stored = Account & { salt: string; hash: string };

const ACCOUNTS = "has-demo-accounts";
const SESSION = "has-demo-session";
const CHANGED = "has-demo-account-changed";

function read<T>(key: string, fallback: T): T {
  try {
    return (JSON.parse(localStorage.getItem(key) ?? "null") as T | null) ?? fallback;
  } catch {
    return fallback;
  }
}

/** Returns false when the browser does not allow storage. */
function write(key: string, value: unknown) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  } finally {
    window.dispatchEvent(new Event(CHANGED));
  }
}

const toHex = (bytes: Uint8Array) => Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");

/** Only this one-way code of the password is kept, never the password. */
async function hashOf(password: string, salt: string) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: new TextEncoder().encode(salt), iterations: 210_000 },
    key,
    256,
  );
  return toHex(new Uint8Array(bits));
}

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const NO_STORAGE = "This browser does not allow saving here. Try outside private browsing.";

function validate(input: Record<string, unknown>, isNew: boolean) {
  const name = text(input.name).slice(0, 80);
  const email = text(input.email).toLowerCase();
  const password = typeof input.password === "string" ? input.password : "";
  const errors: AccountErrors = {};
  if (isNew && !name) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter an email address like name@example.com.";
  if (!password) errors.password = "Enter a password.";
  else if (isNew && password.length < 8) errors.password = "Use at least 8 characters.";
  return { name, email, password, errors };
}

export const AccountModel = {
  async signUp(input: Record<string, unknown>): Promise<AccountErrors> {
    const { name, email, password, errors } = validate(input, true);
    if (Object.keys(errors).length) return errors;
    const accounts = read<Stored[]>(ACCOUNTS, []);
    if (accounts.some((account) => account.email === email)) return { email: "This email already has an account here. Log in instead." };
    const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
    const saved = write(ACCOUNTS, [...accounts, { name, email, salt, hash: await hashOf(password, salt) }]);
    if (!saved || !write(SESSION, { name, email })) return { email: NO_STORAGE };
    return {};
  },

  async logIn(input: Record<string, unknown>): Promise<AccountErrors> {
    const { email, password, errors } = validate(input, false);
    if (Object.keys(errors).length) return errors;
    const account = read<Stored[]>(ACCOUNTS, []).find((item) => item.email === email);
    if (!account) return { email: "There is no account with this email in this browser. Sign up first." };
    if ((await hashOf(password, account.salt)) !== account.hash) return { password: "That password is not right. Try again." };
    return write(SESSION, { name: account.name, email }) ? {} : { email: NO_STORAGE };
  },

  logOut: () => void write(SESSION, null),

  /** Removes the account from this browser, and logs out. */
  remove(email: string) {
    write(ACCOUNTS, read<Stored[]>(ACCOUNTS, []).filter((account) => account.email !== email));
    write(SESSION, null);
  },

  /** The session as stored text, so that React can tell whether it changed. */
  snapshot() {
    try {
      return localStorage.getItem(SESSION);
    } catch {
      return null;
    }
  },

  subscribe(onChange: () => void) {
    window.addEventListener(CHANGED, onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener(CHANGED, onChange);
      window.removeEventListener("storage", onChange);
    };
  },
};
