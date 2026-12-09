import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import readline from 'readline';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const ENV_FILE = path.join(ROOT_DIR, '.env');

async function setAdminPassword(password) {
  if (!password || password.trim().length < 6) {
    console.error('Error: Password must be at least 6 characters long.');
    process.exit(1);
  }

  const saltRounds = 10;
  const hash = await bcrypt.hash(password.trim(), saltRounds);

  let envContent = '';
  if (fs.existsSync(ENV_FILE)) {
    envContent = fs.readFileSync(ENV_FILE, 'utf8');
  }

  // Generate session secret if not exists
  let sessionSecret = crypto.randomBytes(32).toString('hex');
  if (envContent.includes('SESSION_SECRET=')) {
    const match = envContent.match(/SESSION_SECRET=(.+)/);
    if (match && match[1]) {
      sessionSecret = match[1].trim();
    }
  }

  // Replace or append ADMIN_PASSWORD_HASH and SESSION_SECRET
  const lines = envContent.split(/\r?\n/).filter(line => 
    !line.startsWith('ADMIN_PASSWORD_HASH=') && 
    !line.startsWith('SESSION_SECRET=')
  );

  lines.push(`SESSION_SECRET=${sessionSecret}`);
  lines.push(`ADMIN_PASSWORD_HASH=${hash}`);

  fs.writeFileSync(ENV_FILE, lines.join('\n').trim() + '\n', 'utf8');

  console.log('\n========================================');
  console.log('✅ Admin credentials configured successfully!');
  console.log(`Saved secure bcrypt hash into ${ENV_FILE}`);
  console.log('You can now log in through the footer admin control.');
  console.log('========================================\n');
}

const argPassword = process.argv[2];
if (argPassword) {
  setAdminPassword(argPassword);
} else {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  rl.question('Enter new Admin CMS password: ', (answer) => {
    rl.close();
    setAdminPassword(answer);
  });
}

