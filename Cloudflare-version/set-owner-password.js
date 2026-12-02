/* Sets your owner password (stevennn): saves a scrambled version into server/owner-hash.mjs. */
'use strict';
const crypto = require('crypto'), readline = require('readline'), fs = require('fs'), path = require('path');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question('\n  Type the owner password you want for "stevennn" (it will show while you type): ', pw => {
  rl.close(); pw = pw.trim();
  if (pw.length < 8) { console.log('\n  Too short. Use at least 8 characters (longer = safer).'); process.exit(1); }
  const hash = crypto.pbkdf2Sync(pw, 'us2-owner-v1', 10000, 32, 'sha256').toString('hex');
  fs.writeFileSync(path.join(__dirname, 'server', 'owner-hash.mjs'), `// Written by "Set Owner Password.bat". Only a scrambled version of the owner password is stored here, never the password itself.\nexport default '${hash}';\n`);
  fs.mkdirSync(path.join(__dirname, '.preview'), { recursive: true }); fs.writeFileSync(path.join(__dirname, '.preview', 'owner-hash.txt'), hash);
  console.log(`\n  Done! Your owner password is saved (scrambled) in server\\owner-hash.mjs.\n\n  Now upload that one file to GitHub: open the "server" folder on GitHub,\n  Add file -> Upload files -> pick owner-hash.mjs -> Commit changes.\n  Cloudflare puts the site back up by itself in about a minute.\n\n  To change the password later, run this again and re-upload the file.\n`);
});
