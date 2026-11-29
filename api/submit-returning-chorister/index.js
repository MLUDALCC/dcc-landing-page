// Records a Returning Chorister Form submission (next-season.html,
// an unlisted page whose link is sent to current choristers).
//
// Same service account and spreadsheet as the Audition Interest form, written
// to its own tab:
//   GOOGLE_SHEETS_RETURNING_TAB_NAME  -- optional; defaults to "Returning Choristers"
// The tab must already exist with its header row.

const { appendRow } = require("../pledge-data/googleSheets");
const { checkAddress } = require("../submit-audition-interest/address");

const SEASON = "2027/28";
const SHEET_TAB_NAME = process.env.GOOGLE_SHEETS_RETURNING_TAB_NAME || "Returning Choristers";
const ALLOWED_CHOIRS = ["Training Choir", "Symphonic Voices", "Mixed Ensemble"];
const ALLOWED_PLANS = ["Returning", "Not returning", "Not sure yet"];
const ALLOWED_AUDITION_CHOIRS = ["Symphonic Voices", "Mixed Ensemble"];
const ALLOWED_GENDERS = ["Female", "Male", "Other"];
const ALLOWED_GRADES = ["4th", "5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th"];
const MAX_LEN = 500;
const ALLOWED_SCHOOL_TYPES = ["Public", "Independent", "Homeschool", "Prefer not to say"];
const ALLOWED_RACE_ETHNICITY = [
  "American Indian or Alaska Native", "Asian", "Black or African American", "Hispanic or Latino",
  "Middle Eastern or North African", "Native Hawaiian or Pacific Islander", "White",
  "Another race or ethnicity", "Prefer not to say"
];
const ALLOWED_CURRENT_GRADES = ["3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th"];

// Trim, cap length, and neutralize anything a spreadsheet would treat as a
// formula (values are written with USER_ENTERED, so a submission beginning
// with = + - or @ could otherwise run as a formula once staff open the sheet).
function clean(value) {
  let s = typeof value === "string" ? value.trim() : "";
  if (s.length > MAX_LEN) s = s.slice(0, MAX_LEN);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

module.exports = async function (context, req) {
  context.res = { headers: { "Content-Type": "application/json" } };

  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY;
  const sheetId = process.env.GOOGLE_SHEETS_AUDITION_SHEET_ID || process.env.GOOGLE_SHEETS_PLEDGE_SHEET_ID;
  if (!clientEmail || !privateKey || !sheetId) {
    context.log.error(
      "GOOGLE_SERVICE_ACCOUNT_EMAIL / GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY / GOOGLE_SHEETS_AUDITION_SHEET_ID (or GOOGLE_SHEETS_PLEDGE_SHEET_ID) is not configured in this Static Web App's settings."
    );
    context.res.status = 500;
    context.res.body = { error: "The form isn't fully set up yet. Please contact us directly at chorus@dalcc.org." };
    return;
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch (e) {
      body = {};
    }
  }
  body = body || {};

  const studentFirstName = clean(body.studentFirstName);
  const studentLastName = clean(body.studentLastName);
  const studentEmail = clean(body.studentEmail);
  const gender = clean(body.gender);
  const grade = clean(body.grade);
  const age = clean(body.age);
  const currentChoir = clean(body.currentChoir);
  const plan = clean(body.plan);
  const notes = clean(body.notes);
  const auditionIntent = clean(body.auditionIntent);
  const auditionChoir = clean(body.auditionChoir);
  const studentStreet1 = clean(body.studentStreet1);
  const studentStreet2 = clean(body.studentStreet2);
  const studentCity = clean(body.studentCity);
  const studentState = clean(body.studentState);
  const studentZip = clean(body.studentZip);
  const parent1Name = clean(body.parent1Name);
  const parent1Street1 = clean(body.parent1Street1);
  const parent1Street2 = clean(body.parent1Street2);
  const parent1City = clean(body.parent1City);
  const parent1State = clean(body.parent1State);
  const parent1Zip = clean(body.parent1Zip);
  const parent1Email = clean(body.parent1Email);
  const parent1Phone = clean(body.parent1Phone);
  const parent2Name = clean(body.parent2Name);
  const parent2Street1 = clean(body.parent2Street1);
  const parent2Street2 = clean(body.parent2Street2);
  const parent2City = clean(body.parent2City);
  const parent2State = clean(body.parent2State);
  const parent2Zip = clean(body.parent2Zip);
  const parent2Email = clean(body.parent2Email);
  const parent2Phone = clean(body.parent2Phone);
  // Current school (all optional). Pulldown choices, plus free text if the school isn't listed.
  const schoolType = clean(body.schoolType);
  const schoolCounty = clean(body.schoolCounty);
  const schoolDistrict = clean(body.schoolDistrict);
  const schoolName = clean(body.schoolName);
  const schoolOther = clean(body.schoolOther);
  let currentGrade = clean(body.currentGrade);
  if (ALLOWED_CURRENT_GRADES.indexOf(currentGrade) === -1) currentGrade = "";
  // Race / ethnicity (optional): only known choices are kept, joined into one cell.
  const raceEthnicity = String(body.raceEthnicity || "")
    .split(";")
    .map(function (x) { return x.trim(); })
    .filter(function (x, i, arr) { return ALLOWED_RACE_ETHNICITY.indexOf(x) !== -1 && arr.indexOf(x) === i; })
    .join("; ");
  const confirmAddress = body.confirmAddress === true || body.confirmAddress === "true";

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!studentFirstName || !studentLastName || !parent1Name || !parent1Email || !parent1Phone || !currentChoir || !plan) {
    context.res.status = 400;
    context.res.body = { error: "Please fill in all required fields." };
    return;
  }
  if (ALLOWED_CHOIRS.indexOf(currentChoir) === -1 || ALLOWED_PLANS.indexOf(plan) === -1) {
    context.res.status = 400;
    context.res.body = { error: "Please choose your chorister's current choir and plans for next season." };
    return;
  }
  if (!emailPattern.test(parent1Email)) {
    context.res.status = 400;
    context.res.body = { error: "Please enter a valid email address." };
    return;
  }
  const short = plan === "Not returning" || plan === "Not sure yet";
  // Returning families say whether the chorister will audition, and for which choir.
  let willAudition = "";
  let auditionFor = "";
  if (plan === "Returning") {
    if (auditionIntent !== "Yes" && auditionIntent !== "No") {
      context.res.status = 400;
      context.res.body = { error: "Please tell us whether your chorister intends to audition." };
      return;
    }
    willAudition = auditionIntent;
    if (auditionIntent === "Yes") {
      if (ALLOWED_AUDITION_CHOIRS.indexOf(auditionChoir) === -1 || auditionChoir === currentChoir) {
        context.res.status = 400;
        context.res.body = { error: "Please choose the choir your chorister would like to audition for." };
        return;
      }
      auditionFor = auditionChoir;
    }
  }
  if (!short) {
    if (
      !studentEmail || !gender || !grade || !age ||
      !studentStreet1 || !studentCity || !studentState || !studentZip ||
      !parent1Street1 || !parent1City || !parent1State || !parent1Zip
    ) {
      context.res.status = 400;
      context.res.body = { error: "Please fill in all required fields." };
      return;
    }
    if (!emailPattern.test(studentEmail) || (parent2Email && !emailPattern.test(parent2Email))) {
      context.res.status = 400;
      context.res.body = { error: "Please enter valid email addresses." };
      return;
    }
    if (ALLOWED_SCHOOL_TYPES.indexOf(schoolType) === -1) {
      context.res.status = 400;
      context.res.body = { error: "Please choose a type of school (or \u201cPrefer not to say\u201d)." };
      return;
    }
    if (schoolType === "Public" || schoolType === "Independent") {
      const NOT_LISTED = "(not listed)";
      let schoolProblem = "";
      if (!schoolCounty) schoolProblem = "Please choose the county where your student's school is located.";
      else if (schoolCounty === NOT_LISTED || schoolDistrict === NOT_LISTED || schoolName === NOT_LISTED) {
        if (!schoolOther) schoolProblem = "Please tell us the name of your student's school.";
      } else if (schoolType === "Public" && !schoolDistrict) schoolProblem = "Please choose your student's school district.";
      else if (!schoolName) schoolProblem = "Please choose your student's school.";
      if (!schoolProblem && !currentGrade) schoolProblem = "Please choose your student's current grade.";
      if (schoolProblem) {
        context.res.status = 400;
        context.res.body = { error: schoolProblem };
        return;
      }
    }
    if (ALLOWED_GENDERS.indexOf(gender) === -1) {
      context.res.status = 400;
      context.res.body = { error: "Please choose one of the options for M/F." };
      return;
    }
    if (ALLOWED_GRADES.indexOf(grade) === -1) {
      context.res.status = 400;
      context.res.body = { error: "Please choose your student's grade." };
      return;
    }
  }

  // Address checks (format, ZIP/state fit, ZIP/city lookup). Parent #2's
  // address is optional, but if any part is given, all of it must be valid.
  const addresses = short ? [] : [
    ["The student\u2019s address", { street1: studentStreet1, street2: studentStreet2, city: studentCity, state: studentState, zip: studentZip }],
    ["Parent/Guardian #1\u2019s address", { street1: parent1Street1, street2: parent1Street2, city: parent1City, state: parent1State, zip: parent1Zip }],
  ];
  if (!short && (parent2Street1 || parent2Street2 || parent2City || parent2State || parent2Zip)) {
    addresses.push(["Parent/Guardian #2\u2019s address", { street1: parent2Street1, street2: parent2Street2, city: parent2City, state: parent2State, zip: parent2Zip }]);
  }
  for (const [label, addr] of addresses) {
    const result = await checkAddress(addr, label);
    if (!result.ok && !(result.soft && confirmAddress)) {
      context.res.status = 400;
      context.res.body = { error: result.error, addressWarning: !!result.soft };
      return;
    }
  }

  try {
    await appendRow(
      sheetId,
      SHEET_TAB_NAME,
      [
        new Date().toISOString(),
        SEASON,
        studentFirstName,
        studentLastName,
        currentChoir,
        plan,
        notes,
        studentEmail,
        gender,
        grade,
        age,
        studentStreet1,
        studentStreet2,
        studentCity,
        studentState.toUpperCase(),
        studentZip,
        parent1Name,
        parent1Street1,
        parent1Street2,
        parent1City,
        parent1State.toUpperCase(),
        parent1Zip,
        parent1Email,
        parent1Phone,
        parent2Name,
        parent2Street1,
        parent2Street2,
        parent2City,
        parent2State.toUpperCase(),
        parent2Zip,
        parent2Email,
        parent2Phone,
        schoolType,
        schoolCounty,
        schoolDistrict,
        schoolName,
        schoolOther,
        currentGrade,
        raceEthnicity,
        // Added after the original columns so existing columns keep their positions.
        willAudition,
        auditionFor,
      ],
      clientEmail,
      privateKey
    );
  } catch (e) {
    context.log.error("Failed to append returning chorister to Google Sheet: " + e.message);
    context.res.status = 502;
    context.res.body = { error: "Something went wrong submitting your form. Please try again, or contact us directly at chorus@dalcc.org." };
    return;
  }

  context.res.status = 200;
  context.res.body = { success: true };
};
