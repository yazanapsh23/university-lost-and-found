require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('../src/config/db');

async function upsertAccount({ name, email, password, role }) {
  if (!email || !password) return false;
  const passwordHash = await bcrypt.hash(password, 12);
  await db.query(
    `INSERT INTO users (full_name, email, password_hash, role)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (email) DO UPDATE
       SET full_name = EXCLUDED.full_name,
           password_hash = EXCLUDED.password_hash,
           role = EXCLUDED.role`,
    [name, email, passwordHash, role]
  );
  console.log(`${role} demo account prepared for ${email}`);
  return true;
}
async function main() {
  const adminCreated = await upsertAccount({
    name: process.env.DEMO_ADMIN_NAME || 'Demo Administrator',
    email: process.env.DEMO_ADMIN_EMAIL,
    password: process.env.DEMO_ADMIN_PASSWORD,
    role: 'ADMIN'
  });
  const studentCreated = await upsertAccount({
    name: process.env.DEMO_STUDENT_NAME || 'Demo Student',
    email: process.env.DEMO_STUDENT_EMAIL,
    password: process.env.DEMO_STUDENT_PASSWORD,
    role: 'STUDENT'
  });
  if (!adminCreated && !studentCreated) throw new Error('Set at least one demo account email and password in the environment.');
  await db.pool.end();
}
main().catch(async (error) => {
  console.error(error.message);
  await db.pool.end();
  process.exit(1);
});
