/* ============================================================
   Workout plan data
   ------------------------------------------------------------
   Current schedule: one calendar, Monday December 7, 2026
   through Friday January 8, 2027. Weekly pattern: Sunday rest,
   Monday Dance, Tuesday Strength, Wednesday Pilates (reset),
   Thursday Cardio/Full Body, Friday Abs/Core, Saturday rest,
   with Christmas Eve/Day and New Year's Eve/Day off.

   Weeks run Sunday through Saturday (the U.S. calendar
   convention), so each week's anchor day is a Sunday.

   The calendar only displays days between PLAN_START_DATE and
   PLAN_END_DATE (inclusive); js/calendar.js skips rendering any
   day outside that range, so the first week block (which would
   otherwise start in late November/early December) begins
   cleanly on December 7, and the final week stops at January 8.

   The November 1 to 30, 2026 calendar that ran before this one
   is preserved at pages/archive-november.html / js/archive-
   november.js, and is still fully interactive there.

   To extend the plan past January 8, move PLAN_END_DATE forward
   and add the new days/weeks; the calendar renders from this
   data automatically, dates included. By default a week's Sunday
   is computed from PLAN_START_DATE plus 7 days per week number,
   assuming no gaps. If there's a gap, give that week an explicit
   `startDate` (YYYY-MM-DD, its Sunday) instead of relying on the
   week number; that overrides the automatic calculation for that
   week only.

   For a one-off non-workout day that isn't a weekend rest day (a
   holiday, an optional independent reset), use
   { off: true, label: "...", note: "..." } instead of a video
   entry or REST.

   If a video's owner has disabled embedding (shows as YouTube
   "Error 153" in the modal), add `noEmbed: true` to that video's
   entry; the modal then skips the iframe entirely and shows a
   "watch on YouTube" link instead, and the day card's hint text
   changes to match.
   ============================================================ */

// Sunday of Week 1, in YYYY-MM-DD form.
const PLAN_START_DATE = "2026-12-07";

// Last date the calendar should display (inclusive), in YYYY-MM-DD form.
const PLAN_END_DATE = "2027-01-08";

const WEEKDAY_ORDER = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// type -> controls the pill color (see css `.cat-*` classes)
// category -> the label actually shown on the card
const VIDEOS = {
  fitFabDanceCardio: { type: "dance", category: "Fit & Fab Dance", videoId: "CKlbPdnLbTI", title: "Dance Cardio Workout", note: "About 32 minutes. No equipment needed." },
  growWithJoStandingStrengthCore: { type: "strength", category: "Grow with Jo Strength", videoId: "TtpH3yJxVuE", title: "Standing Strength & Core", note: "About 24 minutes. Grab a pair of dumbbells." },
  growWithJoFullBodyStandingPilates: { type: "pilates", category: "Grow with Jo Pilates", videoId: "0yn2hms1Uwc", title: "Full Body Standing Pilates", note: "About 12 minutes. No equipment, a calming flow." },
  standingPilatesLowImpactHiit: { type: "cardio", category: "Full Body / HIIT", videoId: "_eCWy383FIQ", title: "Standing Pilates-Style Low-Impact HIIT", note: "About 20 minutes. No equipment; provisional pick, channel unconfirmed." },
  you1stLondonFireUpYourCore: { type: "strength", category: "You1stLondon Core", videoId: "QXW01rXS2oo", title: "Standing Abs: Fire Up Your Core", note: "About 20 minutes. Modify as needed." },
  japaneseWalking5000Steps: { type: "mobility", category: "Fun Cardio & Dance", videoId: "A79WXnaZ7Fo", title: "Japanese Walking: 5,000 Steps", note: "Pace to be assessed as a group. No equipment; channel unconfirmed." },
  eleniFitStandingCardioStrength: { type: "strength", category: "Eleni Fit Strength", videoId: "X1tMY20iKrY", title: "Standing Cardio + Strength", note: "About 33 minutes. Grab a pair of dumbbells." },
  eleniFitStandingMorningPilates: { type: "pilates", category: "Eleni Fit Pilates", videoId: "sWUWf7oWAEM", title: "Standing Morning Pilates", note: "About 24 minutes. No equipment." },
  juiceToyaDumbbellBodyweightHiit: { type: "cardio", category: "Full Body / HIIT", videoId: "El3AyikL0Bg", title: "Standing Dumbbell & Bodyweight HIIT", note: "About 30 minutes. Grab a pair of dumbbells." },
  you1stLondonStandingAbs: { type: "strength", category: "You1stLondon Core", videoId: "nC1VpkyyGFU", title: "Standing Abs", note: "About 20 minutes. No equipment." },
  upToTheBeatDuaLipaCardio: { type: "dance", category: "Up to the BEat Fit Dance", videoId: "4TBV3dLVU08", title: "Dua Lipa Cardio Dance", note: "About 30 minutes. No equipment." },
  growWithJoCardioStrengthBeat: { type: "strength", category: "Grow with Jo Strength", videoId: "rweBMn9c3uM", title: "Cardio Strength to the Beat", note: "About 32 minutes. Light dumbbells." },
  eleniFitStandingWalkingPilates: { type: "pilates", category: "Eleni Fit Pilates", videoId: "OnU-gmZUreA", title: "Standing Walking Pilates", note: "About 33 minutes. Optional light dumbbells, feel free to skip them for a true reset day." },
  fitnessMarshallSweatSession: { type: "dance", category: "Fitness Marshall Dance", videoId: "Z7QGF4l9buc", title: "Sweat Session: Day 2", note: "About 30 minutes. Preview the choreography ahead of time if you like." },
  growWithJoStandingDumbbellWorkout: { type: "strength", category: "Grow with Jo Strength", videoId: "fISuclX9Dbk", title: "Full Body Standing Dumbbell Workout", note: "About 30 minutes. Grab a pair of dumbbells." },
  eleniFitStandingPilatesFullBody: { type: "pilates", category: "Eleni Fit Pilates", videoId: "e2cJHRo-6R0", title: "Standing Pilates (Full Body)", note: "About 33 minutes. No equipment." },
  growWithJoJloDanceParty: { type: "dance", category: "Grow with Jo Dance", videoId: "C70NlH2Qhlg", title: "JLo-Inspired Dance Party", note: "About 17 minutes. No equipment." },
  juiceToyaStandingDumbbellStrength: { type: "strength", category: "Juice & Toya Strength", videoId: "-vGcK_1glIk", title: "Standing Dumbbell Strength", note: "About 33 minutes. Grab a pair of dumbbells." },
  eleniFitStandingMorningPilates12: { type: "pilates", category: "Eleni Fit Pilates", videoId: "mlkQcPQHBE0", title: "Standing Morning Pilates (12 Minutes)", note: "About 12 minutes. No equipment." },
  eleniFitBeginnerStandingWorkout: { type: "cardio", category: "Full Body / HIIT", videoId: "yniZSd9_TSM", title: "Beginner Standing Workout (No Jumping)", note: "About 20 minutes. No equipment, total-beginner friendly." },
  eleniFitStandingAbs: { type: "strength", category: "Eleni Fit Core", videoId: "vKUiPJQ4Ijs", title: "Standing Abs Workout", note: "About 21 minutes. No equipment." }
};

const REST = { rest: true };

const WEEKS = [
  {
    week: 1,
    title: "December 7 to 13",
    startDate: "2026-12-06",
    days: {
      Sunday: REST,
      Monday: { ...VIDEOS.fitFabDanceCardio },
      Tuesday: { ...VIDEOS.growWithJoStandingStrengthCore },
      Wednesday: { ...VIDEOS.growWithJoFullBodyStandingPilates },
      Thursday: { ...VIDEOS.standingPilatesLowImpactHiit },
      Friday: { ...VIDEOS.you1stLondonFireUpYourCore },
      Saturday: REST
    }
  },
  {
    week: 2,
    title: "December 14 to 20",
    startDate: "2026-12-13",
    days: {
      Sunday: REST,
      Monday: { ...VIDEOS.japaneseWalking5000Steps },
      Tuesday: { ...VIDEOS.eleniFitStandingCardioStrength },
      Wednesday: { ...VIDEOS.eleniFitStandingMorningPilates },
      Thursday: { ...VIDEOS.juiceToyaDumbbellBodyweightHiit },
      Friday: { ...VIDEOS.you1stLondonStandingAbs },
      Saturday: REST
    }
  },
  {
    week: 3,
    title: "December 21 to 27 (Christmas week)",
    startDate: "2026-12-20",
    days: {
      Sunday: REST,
      Monday: { ...VIDEOS.upToTheBeatDuaLipaCardio },
      Tuesday: { ...VIDEOS.growWithJoCardioStrengthBeat },
      Wednesday: { ...VIDEOS.eleniFitStandingWalkingPilates },
      Thursday: { off: true, label: "Christmas Eve: no workout", note: "No live group call or scheduled workout today. Enjoy the holiday!" },
      Friday: { off: true, label: "Christmas Day: no workout", note: "No live group call or scheduled workout today. Enjoy the holiday!" },
      Saturday: REST
    }
  },
  {
    week: 4,
    title: "December 28 to January 3 (New Year's week)",
    startDate: "2026-12-27",
    days: {
      Sunday: REST,
      Monday: { ...VIDEOS.fitnessMarshallSweatSession },
      Tuesday: { ...VIDEOS.growWithJoStandingDumbbellWorkout },
      Wednesday: { ...VIDEOS.eleniFitStandingPilatesFullBody },
      Thursday: { off: true, label: "New Year's Eve: no workout", note: "No live group call or scheduled workout today. Enjoy the holiday!" },
      Friday: { off: true, label: "New Year's Day: no workout", note: "No live group call or scheduled workout today. Enjoy the holiday!" },
      Saturday: REST
    }
  },
  {
    week: 5,
    title: "January 4 to 8",
    startDate: "2027-01-03",
    days: {
      Sunday: REST,
      Monday: { ...VIDEOS.growWithJoJloDanceParty },
      Tuesday: { ...VIDEOS.juiceToyaStandingDumbbellStrength },
      Wednesday: { ...VIDEOS.eleniFitStandingMorningPilates12 },
      Thursday: { ...VIDEOS.eleniFitBeginnerStandingWorkout },
      Friday: { ...VIDEOS.eleniFitStandingAbs }
      // This is the last week of the plan: Saturday Jan 9 onward is
      // intentionally not included. See PLAN_END_DATE above.
    }
  }
];

const GUIDELINES = [
  "Form first, then range of motion, speed, and weight, in that order.",
  "Start with body weight, water bottles, or 2 to 5 lb dumbbells; the last reps should feel challenging but controlled.",
  "Keep a sturdy chair or counter nearby for balance. Never feel obligated to keep pace with the instructor.",
  "For the first two weeks: dance or cardio around 4 to 5 out of 10 effort, strength or Pilates around 5 to 6 out of 10, Friday recovery around 2 to 3 out of 10.",
  "If Tuesday strength leaves your legs significantly sore, replace Wednesday Pilates with gentle standing mobility instead of pushing through it.",
  "Sharp pain, dizziness, a sudden pop, or unusual shortness of breath means stop. Call 911 for chest pressure or pain."
];

// Returns the Sunday (as a Date) of the given week object: its explicit
// startDate if set, otherwise computed from PLAN_START_DATE and week number.
function getWeekMonday(week) {
  if (week.startDate) {
    return new Date(week.startDate + "T00:00:00");
  }
  const start = new Date(PLAN_START_DATE + "T00:00:00");
  const d = new Date(start);
  d.setDate(d.getDate() + (week.week - 1) * 7);
  return d;
}

// Compute the real calendar date (as a Date) for a given week object and weekday name.
function getDateForDay(week, weekdayName) {
  const sunday = getWeekMonday(week);
  const weekdayIndex = WEEKDAY_ORDER.indexOf(weekdayName);
  const d = new Date(sunday);
  d.setDate(d.getDate() + weekdayIndex);
  return d;
}

if (typeof module !== "undefined") {
  module.exports = { PLAN_START_DATE, PLAN_END_DATE, WEEKDAY_ORDER, WEEKS, GUIDELINES, getWeekMonday, getDateForDay };
}
