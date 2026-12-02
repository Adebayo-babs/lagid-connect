// Clears demo history so a recording starts fresh.
// Keeps businesses, API keys, residents and linked
// wallets. Deletes requests, approvals, connected
// businesses, gate passes and the activity/audit log.
//
//   npm run reset -- --yes

import mongoose from 'mongoose';
import { connectDb } from '../src/db.js';
import {
  Request,
  Grant,
  Credential,
  Event,
  Presentation,
} from '../src/models/index.js';

async function main() {
  if (!process.argv.includes('--yes')) {
    console.log('This deletes all requests, grants,');
    console.log('gate passes and activity history.');
    console.log('Run again with: npm run reset -- --yes');
    process.exit(1);
  }

  await connectDb();
  const models = { Request, Grant, Credential, Event, Presentation };
  for (const [name, M] of Object.entries(models)) {
    const { deletedCount } = await M.deleteMany({});
    console.log(`${name}: ${deletedCount} deleted`);
  }
  console.log('\nDone. Businesses, keys and wallets kept.');
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
