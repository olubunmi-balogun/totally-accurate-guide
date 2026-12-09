/* ============================================================
   CareBridge: caregiver verification front-end
   DG8002 Website Project. Author: Olubunmi Balogun

   Front end only. The caregiver records below are hard-coded
   demonstration data. There is no back end and nothing is stored.
   ============================================================ */


/* ---------- 1. THE DATA ---------- */
/* One object per caregiver. Each holds the three things a family
   needs to see: who they are, who vouches for them, and whether
   their Vulnerable Sector Check is still current. */

const caregivers = {
  amara: {
    name: "Amara O.",
    role: "Educational assistant",
    institution: "Parkview Public School",
    hourlyRate: 24,
    matchScore: 94,
    identityVerified: true,
    attestationCurrent: true,
    screeningExpires: "2027-04-18"
  },
  daniel: {
    name: "Daniel R.",
    role: "Personal support worker",
    institution: "Riverside Long-Term Care",
    hourlyRate: 27,
    matchScore: 81,
    identityVerified: true,
    attestationCurrent: false,
    screeningExpires: "2027-01-09"
  },
  priya: {
    name: "Priya S.",
    role: "Early childhood educator",
    institution: "Maple Grove Childcare",
    hourlyRate: 22,
    matchScore: 88,
    identityVerified: true,
    attestationCurrent: true,
    screeningExpires: "2026-08-30"
  }
};


/* ---------- 2. THE ELEMENTS ---------- */

const caregiverSelect = document.getElementById("caregiver-select");
const profileCard     = document.getElementById("profile-card");
const caregiverName   = document.getElementById("caregiver-name");
const caregiverRole   = document.getElementById("caregiver-role");
const statusBadge     = document.getElementById("status-badge");
const verdict         = document.getElementById("verdict");
const contactButton   = document.getElementById("contact-button");
const contactOutput   = document.getElementById("contact-output");
const hourlyRate      = document.getElementById("hourly-rate");
const matchScore      = document.getElementById("match-score");

const checkIdentity    = document.getElementById("check-identity");
const checkAttestation = document.getElementById("check-attestation");
const checkScreening   = document.getElementById("check-screening");


/* ---------- 3. HELPERS ---------- */

/* Fill in one row of the check list: the tick or cross, and the detail text. */
function setCheck(row, passed, detailText) {
  row.classList.remove("is-pass", "is-fail");
  row.classList.add(passed ? "is-pass" : "is-fail");
  row.querySelector(".check-mark").textContent = passed ? "✓" : "✕";
  row.querySelector(".check-detail").textContent = detailText;
}

/* Turn 2027-04-18 into 18 April 2027 so a person can read it. */
function formatDate(isoDate) {
  const months = ["January", "February", "March", "April", "May", "June",
                  "July", "August", "September", "October", "November", "December"];
  const parts = isoDate.split("-");
  return Number(parts[2]) + " " + months[Number(parts[1]) - 1] + " " + parts[0];
}


/* ---------- 4. DRAW THE PROFILE ---------- */

function showCaregiver(key) {
  const person = caregivers[key];

  caregiverName.textContent = person.name;
  caregiverRole.textContent = person.role + " at " + person.institution;

  /* Rate and match score, the other two things a family compares on. */
  hourlyRate.textContent = "$" + person.hourlyRate + "/hr";
  matchScore.textContent = person.matchScore + "% match";

  /* Has the Vulnerable Sector Check expired? Compare the stored date to today. */
  const expiryDate = new Date(person.screeningExpires);
  const screeningCurrent = expiryDate > new Date();

  setCheck(checkIdentity, person.identityVerified,
           person.identityVerified ? "Government ID matched" : "Not completed");

  setCheck(checkAttestation, person.attestationCurrent,
           person.attestationCurrent
             ? "Confirmed by " + person.institution
             : "Awaiting confirmation from " + person.institution);

  setCheck(checkScreening, screeningCurrent,
           screeningCurrent
             ? "Valid until " + formatDate(person.screeningExpires)
             : "Expired " + formatDate(person.screeningExpires));

  /* Work out the single overall state from the three checks. */
  let state = "";
  let message = "";

  if (!screeningCurrent) {
    state = "lapsed";
    message = "This caregiver's screening has expired. Contact is blocked until it is renewed.";
  } else if (!person.attestationCurrent || !person.identityVerified) {
    state = "partial";
    message = "Partly verified. One check is still outstanding, so contact is not yet available.";
  } else {
    state = "verified";
    message = "All three checks are current. You can contact this caregiver.";
  }

  /* Swap the CSS classes. The stylesheet does the colouring. */
  profileCard.classList.remove("is-verified", "is-partial", "is-lapsed");
  profileCard.classList.add("is-" + state);

  statusBadge.classList.remove("is-verified", "is-partial", "is-lapsed");
  statusBadge.classList.add("is-" + state);
  statusBadge.textContent = state;

  verdict.textContent = message;

  /* Only a fully verified caregiver can be contacted. */
  contactButton.disabled = (state !== "verified");
  contactOutput.textContent = "";
}


/* ---------- 5. EVENTS ---------- */

/* Event 1: the visitor picks a different caregiver. */
caregiverSelect.addEventListener("change", function () {
  showCaregiver(caregiverSelect.value);
});

/* Event 2: the visitor asks to be put in touch. */
contactButton.addEventListener("click", function () {
  const person = caregivers[caregiverSelect.value];
  contactOutput.textContent =
    "Request sent. " + person.name + " will be told you are looking for care.";
});


/* Draw the first caregiver when the page opens. */
showCaregiver(caregiverSelect.value);
