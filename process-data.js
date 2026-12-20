// Based on MKP USA's Specialized NWTA Planner & MOU (Feb 2026). Wording is shortened; the PDF is the source.
window.PROCESS = {
  steps: [
    "A written request, from the constituency or the Area, with a target date range, expected enrollment and who it serves.",
    "The Area Council and/or the constituency votes to approve or decline.",
    "Both sides complete the planning agreement before any money is committed, staff recruited, or enrollment begins.",
    "The Area notifies MKP USA through the normal listing process, with a break-even or better budget."
  ],
  // from/to = how long before the weekend. unit: months or weeks. "after" items just show text.
  timeline: [
    { what: "Formal request submitted",                 from: 12, to: 9, unit: "months", who: "Joint" },
    { what: "Council and constituency vote on hosting", from: 11, to: 8, unit: "months", who: "Joint" },
    { what: "Planning agreement completed and signed",  from: 10, to: 7, unit: "months", who: "Joint" },
    { what: "Go/No-Go decision",                        from: 9,  to: 7, unit: "months", who: "Joint", review: true },
    { what: "Budget developed and approved",            from: 9,  to: 6, unit: "months", who: "Joint" },
    { what: "MKP USA notification submitted",           from: 9,  to: 6, unit: "months", who: "Host Area" },
    { what: "NWTA Leader confirmed and approved",       from: 9,  to: 6, unit: "months", who: "Joint" },
    { what: "Site secured and contract signed",         from: 8,  to: 6, unit: "months", who: "Host Area" },
    { what: "Staff recruitment begins",                 from: 7,  to: 5, unit: "months", who: "Joint" },
    { what: "Enrollment and outreach launch",           from: 6,  to: 4, unit: "months", who: "Constituency leads" },
    { what: "PIT sessions scheduled and held",          from: 4,  to: 3, unit: "months", who: "Constituency leads" },
    { what: "Final staff confirmation and orientation", from: 6,  to: 4, unit: "weeks",  who: "Joint" },
    { what: "Homecoming",                  after: "1 to 2 weeks after the weekend", who: "Constituency leads" },
    { what: "Financial reconciliation",    after: "15 to 30 days after",            who: "Joint" },
    { what: "After-action review",         after: "30 days after",                  who: "Joint" }
  ],
  // The items the Area and the constituency decide together. "Decided by" starts blank on purpose.
  decisions: [
    { group: "Money", items: ["Site rental", "Food and Men of Service costs", "Materials and printing", "Homecoming expenses", "PIT costs", "NWTA Leader costs", "Travel costs", "Marketing and outreach costs", "Staff and enrollment meeting costs"] },
    { group: "Roles and operations", items: ["Enrollment coordinator", "Go/No-Go date", "Staff selection process", "Leader team choices", "PIT leader choices", "Weekend admin", "Scholarships (criteria and funding)", "Site selection", "Budget development and approval", "Who oversees spending and receivables"] },
    { group: "Communication", items: ["Email announcements to Areas and V-Groups", "Social media and digital outreach", "Outreach to the community", "Coordination with MKP USA", "Press and outside communications"] },
    { group: "If the numbers don't work out", items: ["Profit split", "Who covers a loss", "Final financial reconciliation timeline", "Reserve fund contribution"] }
  ],
  goNoGoNote: "Under review. MKP USA recommends this check 7 to 9 months out. In the same timeline, enrollment launches 4 to 6 months out, staff recruitment 5 to 7, and PIT sessions 3 to 4, and earlier weekends saw most sign-ups in the last couple of months. One approach discussed: treat 7 to 9 months as planning lead time, not a cancellation deadline. Tell us what you think.",
  goNoGo: [
    "Minimum enrollment met, or on track to be met",
    "Site confirmed and contract signed",
    "NWTA Leader confirmed and approved by both sides",
    "Staff roster complete, with all essential roles filled",
    "Budget on track and commitments funded",
    "Insurance and safety requirements satisfied",
    "PIT sessions scheduled and on track"
  ],
  roles: {
    area: ["Holds the money and the official budget", "Signs the site contract", "Handles MKP USA submissions, insurance and reporting", "Names an Area contact (usually the Area Administrator)"],
    constituency: ["Leads enrollment and outreach to the community it serves", "Recommends staff", "Helps with homecomings", "Helps plan out-of-area PIT support", "Names a constituency contact"],
    champion: "MKP USA also describes an event champion: the voice and face of the training, working closely with Area administration."
  }
};
