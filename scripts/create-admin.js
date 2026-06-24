// Run this script ONCE to create the first admin user
// Usage: node scripts/create-admin.js

const crypto = require('crypto');

const email = 'daniel@grossiweb.com';
const password = 'grossiweb2026'; // Change this to whatever you want
const name = 'Daniel Pineda';
const role = 'admin';

const salt = crypto.randomBytes(32).toString('hex');
const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');

console.log('Run this SQL in Supabase SQL Editor:\n');
console.log(`INSERT INTO admin_users (email, name, role, password_hash, salt)
VALUES ('${email}', '${name}', '${role}', '${hash}', '${salt}');`);
console.log('\n---');
console.log(`Login credentials:`);
console.log(`Email: ${email}`);
console.log(`Password: ${password}`);
console.log('\nChange the password in this script before running if you want a different one.');
