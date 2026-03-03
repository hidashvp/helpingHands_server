import dotenv from "dotenv";
import path from "path";

// load environment variables as early as possible before importing
// anything else.  this ensures modules that reference `process.env`
// during load have the correct values.
const envPath = path.resolve(__dirname, ".env");
dotenv.config({ path: envPath, override: true });

import { startServer } from './frameworks/config/app' // moved below dotenv config

// log what we imported from the file; this distinguishes between an
// outdated .env and a stale process environment variable.  Remove both
// logs once your connection string is stable.
try {
    // show file contents for debugging (trim if very long)
    const fs = require('fs');
    const raw = fs.readFileSync(envPath, 'utf8');
    console.log('contents of .env:', raw.split(/\r?\n/)[0]);
} catch (e:any) {
    console.warn('could   not read .env file', e.message);
}

console.log('loading environment variables from', process.env.JWT_SECRET_KEY);

startServer().catch(err => console.error('Server failed to start:', err));

