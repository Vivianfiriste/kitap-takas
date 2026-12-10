// Komut satırından yönetim:
//   npm run yonetim -- admin ornek@mail.com
//   npm run yonetim -- sifre ornek@mail.com
import { randomBytes } from 'node:crypto';
import { openDb } from './db.js';
import { hashPassword } from './auth.js';

const [command, arg] = process.argv.slice(2);
const db = await openDb();

try {
  const email = String(arg ?? '').trim().toLowerCase();
  const result = await db.execute({
    sql: 'SELECT id FROM users WHERE email = ?',
    args: [email]
  });
  const user = result.rows[0];
  if (!user) throw new Error('Bu e-posta ile kullanıcı yok. Önce siteden kayıt olun.');

  if (command === 'admin') {
    await db.execute({ sql: 'UPDATE users SET is_admin = 1 WHERE id = ?', args: [user.id] });
    console.log(`${email} artık yönetici.`);
  } else if (command === 'sifre') {
    const password = randomBytes(9).toString('base64url');
    await db.execute({ sql: 'UPDATE users SET password_hash = ? WHERE id = ?', args: [await hashPassword(password), user.id] });
    await db.execute({ sql: 'DELETE FROM sessions WHERE user_id = ?', args: [user.id] });
    console.log(`Geçici şifre: ${password}`);
  } else {
    console.log('Kullanım: admin <e-posta> | sifre <e-posta>');
    process.exitCode = 1;
  }
} finally {
  await db.close();
}
