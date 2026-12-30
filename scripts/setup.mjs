// Asks for the first admin account and writes it to .env.local, which stays on this computer.
// Use: npm run setup
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";
const file = ".env.local", ask = createInterface({ input: process.stdin, output: process.stdout });
if (existsSync(file) && /^ADMIN_PASSWORD=.+/m.test(readFileSync(file, "utf8"))) console.log("The admin account is already set in .env.local. Run: npm run dev");
else {
  let email = "", password = "";
  while (!/^\S+@\S+\.\S+$/.test(email)) email = (await ask.question("Email for the admin panel: ")).trim();
  while (password.length < 12 || /["\n]/.test(password)) password = (await ask.question("Password (at least 12 characters, no quotation marks): ")).trim();
  const base = readFileSync(existsSync(file) ? file : ".env.example", "utf8");
  // A function, so that a $ in the password is kept as typed. Next.js reads "\$" as a plain $.
  writeFileSync(file, base.replace(/^ADMIN_EMAIL=.*$/m, () => `ADMIN_EMAIL=${email}`).replace(/^ADMIN_PASSWORD=.*$/m, () => `ADMIN_PASSWORD="${password.replace(/\$/g, "\\$")}"`));
  console.log("Saved. Now run: npm run dev");
}
ask.close();
