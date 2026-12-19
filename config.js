// ONE place to edit for links, dates and wording. Leave a url as "" and the card shows "link coming".
window.HUB = {
  eventName: "GBTQ NWTA Weekend",
  status: "In planning. A period of input is open.",
  when: "August 2027 (exact dates to be confirmed)",
  where: "Camp Talisman, Zirconia, NC",
  eventDate: "2027-08-01",        // approximate is fine; set the real start date when known (YYYY-MM-DD). Drives the timeline on "How we're planning".
  contactEmail: "",               // the one shared address for this event
  inputDeadline: "January 8",     // shown until the script answers; the script (CLOSES_ON in Code.gs) is the real source
  showInterest: false,            // set true when the Council is ready for the public "I'm interested" sign-up page

  inputApiUrl: "",                // the Apps Script web app address ending in /exec (see INPUT-APP-SETUP.md). The deadline is read from the script.
  inputFormUrl: "",               // Google Form > Send > link
  inputFormEmbed: "",             // Google Form > Send > <> embed: only the src address (ends ?embedded=true). Optional.
  interestFormUrl: "",
  interestFormEmbed: "",
  homeCalendarEmbed: "",

  // Edit freely. Short, plain, true. Only list what has actually happened.
  whereWeAre: [
    "August is on the MKP calendar.",
    "We are identifying an event champion.",
    "The GBTQ Council is being asked for input before any roles are confirmed.",
    "We are following MKP USA's Specialized NWTA planning checklist, step by step."
  ],

  tools: [
    { name: "Event calendar", desc: "Every meeting, deadline and work session for this event.", url: "" },
    { name: "Meeting finder (MKP Meet)", desc: "Find a time that works for the group, or pick dates for a training.", url: "https://mkp-greater-carolinas.github.io/meet/" },
    { name: "Team email hub", desc: "One address to reach the planning team. Replies stay in one thread.", url: "" }
  ],

  references: [
    { name: "Specialized NWTA Planner & MOU (Feb 2026)", desc: "MKP USA's planning agreement between the Area and the constituency.", url: "" },
    { name: "Specialized NWTAs in the US (Aug 2024)", desc: "MKP USA's overview: who does what, and the kinds of specialized NWTA.", url: "" }
  ],

  folders: [
    { name: "Start here", desc: "Plain-language overview, who's who, decisions so far.", url: "" },
    { name: "Venue & logistics", desc: "Camp Talisman contract, site questions, cost model.", url: "" },
    { name: "Budget & registration", desc: "Pricing, scholarships, sign-ups.", url: "" },
    { name: "Staff & roles", desc: "Who is doing what, training, schedules.", url: "" },
    { name: "Food & kitchen", desc: "Menus, shopping lists, crew.", url: "" },
    { name: "Council & approvals", desc: "GBTQ Council notes and sign-offs.", url: "" },
    { name: "Outreach & communications", desc: "Drafts, flyers, announcements.", url: "" }
  ],

  houseRules: [
    "Decisions get written in the Council & approvals folder, not just said on a call.",
    "Documents live in the folders here. Send a link, not an attachment.",
    "Meetings get scheduled on the event calendar, not by side email.",
    "Questions for the team go to the team email address so everyone sees the answer."
  ],

  // The four topics for the period of input. Refine the wording with Mark before sharing.
  inputTopics: [
    { name: "Welcoming spaces", desc: "What would make this weekend feel safe and welcoming, for you or for men you know?" },
    { name: "Difficult conversations", desc: "What should staff and leaders be ready to handle well, including when someone makes a mistake?" },
    { name: "Differences inside our community", desc: "Gay, bi, trans and queer men are not one experience. What should we keep in mind?" },
    { name: "Capacity, humility and awareness", desc: "What preparation or training would help the people who serve?" },
    { name: "The planning agreement (MOU)", desc: "MKP USA's agreement is a starting point. What in it works for us, and what does not fit?" }
  ]
};
