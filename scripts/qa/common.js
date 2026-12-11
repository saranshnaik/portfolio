// Shared helpers for the QA scripts (see scripts/qa/README.md).
const fs = require('fs');
const puppeteer = require('puppeteer-core');

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
];

function chromePath() {
  const found = CHROME_CANDIDATES.find((p) => p && fs.existsSync(p));
  if (!found) throw new Error('No Chrome/Chromium found; set CHROME_PATH');
  return found;
}

// protocolTimeout keeps a stuck page from hanging the run forever.
const launch = () => puppeteer.launch({ executablePath: chromePath(), headless: true, protocolTimeout: 30000 });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// Local static export served by serve.js; pass a URL argument to test the live site instead.
const DEFAULT_URL = 'http://127.0.0.1:8766/portfolio/';

module.exports = { chromePath, launch, wait, DEFAULT_URL };
