// ONE place to edit for links, dates and wording. Leave a url as "" and the card shows "link coming".
window.HUB = {
  eventName: "GBTQ NWTA",
  status: "In planning. The GBTQ Council has given its support.",
  when: "August 27-29 2027",
  where: "Camp Talisman, Zirconia, NC",
  eventDate: "2027-08-27",        // approximate is fine; set the real start date when known (YYYY-MM-DD). Drives the timeline on "How we're planning".
  contactEmail: "greatercarolinas@mkpusa.org",               // the one shared address for this event
  boardAddress: "gc-aug2027-nwta@mkpconnect.org",            // the planning email list. Turns on the Conversations tab.
  inputDeadline: "January 8",     // shown until the script answers; the script (CLOSES_ON in Code.gs) is the real source
  showInterest: true,            // set true when the Council is ready for the public "I'm interested" sign-up page

  inputApiUrl: "https://script.google.com/macros/s/AKfycbzYIqd6T0uieQwtqOtlfyfOX0boRoioEwqZyDILVB1Y4BVMEDi9ZhZTGVR81y7LHtGa/exec",                // the Apps Script web app address ending in /exec (see INPUT-APP-SETUP.md). The deadline is read from the script.
  inputFormUrl: "",               // Google Form > Send > link
  inputFormEmbed: "",             // Google Form > Send > <> embed: only the src address (ends ?embedded=true). Optional.
  interestFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSembhbkiwLhaNTvZsntul_05ABsKajRB7XFT6QzhhwE7zSdhg/viewform",
  interestFormEmbed: "https://docs.google.com/forms/d/e/1FAIpQLSembhbkiwLhaNTvZsntul_05ABsKajRB7XFT6QzhhwE7zSdhg/viewform?embedded=true",
  homeCalendarEmbed: "",

  // Edit freely. Short, plain, true. Only list what has actually happened.
  whereWeAre: [
  "The GBTQ Council gave consensus support on December 19 for Greater Carolinas to host this weekend.",
  "It is set for August 27, 2027 at Camp Talisman.",
  "Staff applications are open on MKP Connect.",
  "Still open: leadership, the budget and the program itself. Your input shapes them.",
  "We are using MKP USA's planning agreement as our default, changing only what does not fit, in the open."
],

  tools: [
    { name: "Staff applications (MKP Connect)", desc: "Apply to staff the weekend.", url: "https://mkpconnect.org/civicrm/event/register?reset=1&id=95931" },
    { name: "Event calendar", desc: "Every meeting, deadline and work session for this event.", url: "https://calendar.google.com/calendar/embed?src=c_a48bee8c6b494d1407342d82ba399e87b61799a86d586820379ff4cd0e2db321%40group.calendar.google.com&ctz=America%2FNew_York" },
    { name: "Meeting finder (MKP Meet)", desc: "Find a time that works for the group, or pick dates for a training.", url: "https://mkp-greater-carolinas.github.io/meet/" },
    { name: "Team email hub", desc: "All email to the weekend listserv in one place.", url: "" }
  ],

  references: [
    { name: "Specialized NWTA Planner & MOU (Feb 2026)", desc: "MKP USA's planning agreement between the Area and the constituency.", url: "https://mkpconnect.org/sites/default/files/Specialized%20NWTA%20Planner%20and%20MOU.pdf" },
    { name: "Specialized NWTAs in the US (Aug 2024)", desc: "MKP USA's overview: who does what, and the kinds of specialized NWTA.", url: "https://mkpconnect.org/sites/default/files/Specialized%20NWTAs%20in%20the%20US.pdf" }
  ],

  folders: [
    { name: "Venue & logistics", desc: "Camp Talisman contract, site questions, cost model.", url: "" },
    { name: "Budget & registration", desc: "Pricing, scholarships, sign-ups.", url: "" },
    { name: "Staff & roles", desc: "Who is doing what, training, schedules.", url: "https://mkpconnect.org/event/greater-carolinas-august-2027-nwta" },
    { name: "MOS", desc: "Men of Service: menus, shopping lists, crew.", url: "" },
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
