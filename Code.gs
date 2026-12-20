/**
 * GBTQ NWTA Input (Greater Carolinas)
 * Collects input from the GBTQ Council and the wider community. Anonymous by default.
 *
 * HOW IT'S SPLIT (same pattern as MKP Meet)
 *  - The page people see (input.html) lives on GitHub Pages:
 *    https://mkp-greater-carolinas.github.io/gbtq2027/input.html
 *  - This script stays in the Greater Carolinas Google account and works in the background.
 *    The page asks it for the form's choices and sends answers to it. Nobody signs in.
 *  - Answers land in the "GBTQ NWTA input data" Google Sheet.
 *
 * PRIVACY
 *  - Name and email are only saved if the person types them in.
 *  - The Sheet stores the DATE of each answer, not the time, so nobody can match an answer to
 *    "I saw Dave submit at 9:42".
 *  - Share the Sheet with only the 2 or 3 people who read it. Never "anyone with the link".
 *
 * SET UP (once), signed in as greatercarolinas@mkpusa.org
 *  1. script.google.com > New project. Paste this file into Code.gs.
 *  2. Project Settings (gear) > Time zone: (GMT-05:00) Eastern Time - New York.
 *  3. Pick setup in the function menu, press Run, approve the permissions.
 *     It creates the "GBTQ NWTA input data" Sheet. The link shows in the log.
 *  4. Deploy > New deployment > Web app.  Execute as: Me.  Who has access: Anyone.
 *     Copy the address ending in /exec and paste it into config.js (inputApiUrl).
 *  To change this script later: Deploy > Manage deployments > Edit (pencil) >
 *  Version: New version > Deploy. Never "New deployment": that makes a new address.
 *
 * CHANGING THE DEADLINE: edit CLOSES_ON below, then deploy a New version. The page reads it from here.
 * QUICK READ OF THE ROOM: run summary() from the editor to see counts in the log.
 */

const APP_NAME = 'GBTQ NWTA';
const PAGE_URL = 'https://mkp-greater-carolinas.github.io/gbtq2027/';
const CLOSES_ON = '2027-01-08';   // last day answers are accepted (Eastern). '' means no end date.
const CONTACT_EMAIL = '';          // optional: shown in the confirmation email
const NOTIFY = '';                 // optional: emails (comma separated) that get a one-line ping per answer. '' = none.

// The choices. The page loads these from here, so this is the only place to change them.
const CONNECTION = ['GBTQ Council member', 'GCA leader', 'Staff or Men of Service', 'Initiated brother', 'Other'];
const SUPPORT = ['Fully support it', 'Support it, with questions', 'Not sure yet', 'I have concerns', 'Prefer not to say'];
const ROLES = ['Event champion', 'Weekend coordinator or admin', 'Enrollment and outreach', 'Leader team recommendations',
  'Staff', 'Men of Service (food)', 'Site and logistics', 'Scholarships and fundraising', 'Not at this time'];

const MAXLEN = { name: 60, email: 120, text: 2000 };
const COLS = ['Date', 'Name', 'Email', 'Connection', 'Support', 'Welcoming spaces', 'Difficult conversations',
  'Differences inside our community', 'Capacity, humility and awareness', 'The planning agreement (MOU)', 'Roles of interest', 'Questions for the Council',
  'Choosing staff', 'Initiation', 'Who comes'];   // new columns go at the END so existing answers keep their place

/** Run once from the editor to approve permissions and create the data sheet. */
function setup() {
  const ss = db_();
  Logger.log('Data sheet (share it with 2 or 3 readers only): ' + ss.getUrl());
  Logger.log('Emails left today: ' + MailApp.getRemainingDailyQuota());
}

/** Run from the editor for a quick read of the room. */
function summary() {
  const v = db_().getSheetByName('Input').getDataRange().getValues();
  const count = (col, list) => list.map(o => o + ': ' + v.slice(1).filter(r => String(r[col]).split('; ').indexOf(o) > -1).length).join('\n  ');
  Logger.log('Answers so far: ' + (v.length - 1));
  Logger.log('How people feel:\n  ' + count(4, SUPPORT));
  Logger.log('Who is answering:\n  ' + count(3, CONNECTION));
  Logger.log('Role interest:\n  ' + count(10, ROLES));
}

// ---------------- The doors ----------------

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.fn === 'status') return json_({ ok: true, data: status_() });
  return HtmlService.createHtmlOutput('<p style="font-family:sans-serif;font-size:18px;padding:20px">' +
    APP_NAME + ' input lives at <a href="' + PAGE_URL + 'input.html" target="_top">' + PAGE_URL + 'input.html</a>.</p>')
    .setTitle(APP_NAME).addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function doPost(e) {
  let out;
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    out = { ok: true, data: submit_(body) };
  } catch (err) {
    out = { ok: false, error: String(err && err.message || err) };
  }
  return json_(out);
}

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function today_() { return Utilities.formatDate(new Date(), 'America/New_York', 'yyyy-MM-dd'); }
function closed_() { return !!CLOSES_ON && today_() > CLOSES_ON; }
function closesLabel_() {
  return CLOSES_ON ? Utilities.formatDate(new Date(CLOSES_ON + 'T12:00:00'), 'America/New_York', 'MMMM d') : '';
}

function status_() {
  return { open: !closed_(), closes: closesLabel_(), choices: { connection: CONNECTION, support: SUPPORT, roles: ROLES } };
}

// ---------------- Saving an answer ----------------

function submit_(f) {
  f = f || {};
  if (closed_()) throw new Error('Input closed on ' + closesLabel_() + '. Thank you for caring about this weekend.');
  if (clean_(f.website, 50)) return { saved: true, emailed: false };   // hidden trap field: only bots fill it, so skip quietly

  const name = clean_(f.name, MAXLEN.name);
  const emailRaw = String(f.email || '').trim();
  const email = cleanEmail_(emailRaw);
  if (emailRaw && !email) throw new Error("That email address doesn't look right. Fix it, or clear it to stay anonymous.");
  const connection = CONNECTION.indexOf(f.connection) > -1 ? f.connection : '';
  const support = SUPPORT.indexOf(f.support) > -1 ? f.support : '';
  const roles = (Array.isArray(f.roles) ? f.roles : []).filter(r => ROLES.indexOf(r) > -1);
  const t = k => clean_(f[k], MAXLEN.text, true);
  const welcoming = t('welcoming'), difficult = t('difficult'), differences = t('differences'),
    capacity = t('capacity'), mou = t('mou'), questions = t('questions'),
    staff = t('staff'), initiation = t('initiation'), who = t('who');

  if (!(connection || support || roles.length || welcoming || difficult || differences || capacity || mou || questions || staff || initiation || who)) {
    throw new Error('Please share at least one thing before sending.');
  }

  // A busy-moment brake for the whole script (bots, mistakes). Real traffic here is tiny.
  const cache = CacheService.getScriptCache(), key = 'rate-' + Utilities.formatDate(new Date(), 'UTC', 'yyyyMMddHHmm');
  const n = Number(cache.get(key) || 0) + 1;
  if (n > 40) throw new Error('A lot of people are sending right now. Please try again in a minute.');
  cache.put(key, String(n), 120);

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = db_().getSheetByName('Input');
    if (sh.getLastColumn() < COLS.length) sh.getRange(1, 1, 1, COLS.length).setValues([COLS]);   // adds any new column headings
    sh.appendRow([today_(), name, email, connection, support, welcoming, difficult,
      differences, capacity, mou, roles.join('; '), questions, staff, initiation, who]);
  } finally {
    lock.releaseLock();
  }

  let emailed = false;
  if (email) { try { confirm_(email, name, roles); emailed = true; } catch (e) { /* the answer is saved either way */ } }
  if (NOTIFY) { try { notify_(); } catch (e) { /* ignore */ } }
  return { saved: true, emailed: emailed };
}

function confirm_(email, name, roles) {
  if (MailApp.getRemainingDailyQuota() < 1) return;
  const wants = roles.filter(r => r !== 'Not at this time').length > 0;
  MailApp.sendEmail({
    to: email, name: APP_NAME, subject: 'We got your input: GBTQ NWTA',
    htmlBody:
      '<p>Hi ' + (name ? esc_(name) : 'there') + ',</p>' +
      '<p>Thank you. Your input on the GBTQ NWTA was received.</p>' +
      (wants ? '<p>You mentioned interest in a role. That does not appoint anyone. Roles are confirmed through MKP USA\'s planning checklist, in the open, after input.</p>' : '') +
      '<p>' + (CLOSES_ON ? 'Input is open until ' + esc_(closesLabel_()) + '. ' : '') +
      'We will share what we heard on the planning site: <a href="' + PAGE_URL + '">' + PAGE_URL + '</a></p>' +
      (CONTACT_EMAIL ? '<p>Questions? Write to <a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + '</a>.</p>' : '')
  });
}

function notify_() {
  if (MailApp.getRemainingDailyQuota() < 1) return;
  MailApp.sendEmail({ to: NOTIFY, name: APP_NAME, subject: 'New GBTQ NWTA input',
    htmlBody: '<p>Someone just shared input. Run summary() in the script, or open the data sheet.</p>' });
}

// ---------------- Helpers ----------------

function db_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('GN_SHEET');
  let ss = null;
  if (id) { try { ss = SpreadsheetApp.openById(id); } catch (e) { ss = null; } }
  if (!ss) {
    ss = SpreadsheetApp.create('GBTQ NWTA input data');
    const sh = ss.getSheets()[0];
    sh.setName('Input');
    sh.appendRow(COLS);
    sh.setFrozenRows(1);
    props.setProperty('GN_SHEET', ss.getId());
  }
  return ss;
}

function clean_(s, max, keepLines) {
  s = String(s == null ? '' : s);
  s = keepLines ? s.replace(/[\u0000-\u0009\u000b-\u001f]/g, ' ') : s.replace(/[\u0000-\u001f]/g, ' ');
  s = s.trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;   // keeps the sheet from reading it as a formula
}

function cleanEmail_(s) {
  s = String(s || '').trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) && s.length <= MAXLEN.email ? s : '';
}

function esc_(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
