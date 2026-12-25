/* ============================================================
   EDIT ME — all text content lives here.

   IMAGES: put files in the /images folder of the repo and name them
   after the item's "id":   <id>-1.jpg, <id>-2.jpg, <id>-3.jpg ...
   Add as many (or as few, or none) as you like. Numbers must be
   consecutive (1, 2, 3 ...): the site stops at the first missing one.
   Use lowercase extensions. Allowed: see imageExts below.

   Examples
     images/role-180dc-1.jpg  images/role-180dc-2.png
     images/tool-evaluation-1.webp
     images/proj-tedx-1.jpg … images/proj-tedx-6.jpg
     images/profile-1.jpg     (hero portrait)
     images/hero-accent-1.jpg (small hero photo)
   ============================================================ */
window.SITE_DATA = {
  email: "gopikagopan.1091@gmail.com",
  linkedin: "https://www.linkedin.com/in/gopikagopan1091",
  resume: "Resume.pdf",                                           // <- set to anything truthy to show the Résumé button; the file itself lives in /private and is released by a one-time code

  hero: { now: ["Seeking", "Graduate Consultant", "M. Business Analytics, UTS"] },  // text in the small home-page box (shown until images/hero-accent-1.jpg exists)

  imageDir: "images/",
  imageExts: ["jpg", "jpeg", "png", "webp", "svg", "gif", "avif"],
  imageMax: 12, // most images the site will look for per item

  roles: [
    { id: "role-export-connect", company: "Export Connect", color: "#ee7c34", dates: "Aug 2026 – Nov 2026", short: "Export Connect", title: "Project Intern", org: "Agri-food export consultancy",
      tags: ["Market analysis", "Tools Building", "Scorecards and Presentations"],
      points: ["Modelling: Built a weighted export-potential scorecard ranking crop–market combinations (16 crops, 15 markets).",
               "Stakeholders: Turned it into a Looker Studio dashboard and briefing slides for executives and 5 stakeholder reps.",
               "Research: Synthesised ~5 grower/exporter interviews and 5–10 case studies; prioritised with MoSCoW."],
      skills: ["Market analysis", "Scoring models", "Looker Studio", "Stakeholder briefing", "Prioritisation (MoSCoW)"] },
    { id: "role-180dc", company: "180 Degrees Consulting", color: "#f7c948", dates: "Jun 2025 – September 2026", short: "180DC", title: "Vice President", org: "UTS Chapter of 180 Degrees Consulting",
      tags: ["Process design", "KPIs", "Leadership"],
      points: ["Process: Redesigned workflows for a 20+ member club, cutting analyst ramp-up time.",
               "Performance: Built a KPI-aligned competency framework for data-driven talent decisions.",
               "Strategy: Set priorities and benchmarks with senior leadership; tracked delivery against operational metrics."],
      skills: ["Process design", "KPIs", "Stakeholder management", "People analytics"] },
    { id: "role-wizoona", company: "Wizoona", color: "#b79be0", dates: "May 2024 – Mar 2025", short: "Wizoona", title: "President & Co-Founder", org: "Community startup",
      tags: ["Founding", "Partnerships", "Scaling"],
      points: ["Founding: Scaled a non-profit to 60+ members across two streams in one month.",
               "Partnerships: Secured two university partnerships in Year 1; ran weekly speakers and a newsletter.",
               "Systems: Launched a website and standard onboarding, enabling scale and smooth leadership handovers."],
      skills: ["Founding", "Partnerships", "Community building", "Onboarding design"] },
    { id: "role-foruppo", company: "Foruppo", color: "#f6a56b", dates: "Dec 2023 – Nov 2024", short: "Foruppo", title: "Project Management Intern → Cohort Lead", org: "Startup Studio",
      tags: ["Agile", "MVPs", "Team culture"],
      points: ["Agile: Shipped multiple MVPs in 2-week sprints, turning ambiguous briefs into deliverables.",
               "Ownership: Led Debatify end to end (AI chatbot, resource library, transcript archive), managing scope and stakeholders.",
               "Leadership: Promoted twice in three months to Cohort Lead, owning team processes and culture."],
      skills: ["Agile / sprints", "Product MVPs", "Team leadership"] },
    { id: "role-notetaking", company: "UTS Accessibility Support Program", color: "#f7c948", dates: "Feb 2026 – December 2026", short: "UTS Notetaking", title: "Notetaking Assistant", org: "Accessibility Program for UTS students",
      tags: ["Accessibility", "Clarity"],
      points: ["Providing structured academic support to three students, producing clear and accessible course notes aligned to individual learning needs."],
      skills: ["Accessibility", "Structured writing", "Reliability"] },
    { id: "role-tedx", company: "TEDxGECRIT 2023", color: "#f6a56b", dates: "2022 – 2023", short: "TEDxGECRIT", title: "TEDx Core Organiser", org: "Inaugral TEDx at Rajiv Gandhi Institute of Technology",
      tags: ["Event leadership", "Documentation", "Volunteer management"],
      points: ["Leadership: Led the institution's first TEDx-licensed event with a 70-member volunteer team.",
               "Outcome: Hosted 100+ attendees at 90%+ satisfaction.",
               "Governance: Produced planning frameworks, run sheets and post-event reporting."],
      skills: ["Event leadership", "Documentation", "Volunteer management"],
      sites: [{ label: "TEDxGECRIT website", url: "https://tedxgecrit.vercel.app/" },
              { label: "TEDxGECRIT on TED.com", url: "https://www.ted.com/tedx/events/54285" }] },
    { id: "role-revertech", company: "Revertech IT Solutions", color: "#b79be0", dates: "Sep – Dec 2021", short: "Revertech", title: "Marketing Intern", org: "",
      tags: ["Campaigns", "Digital marketing"],
      points: ["Contributed to planning and execution of 5+ digital marketing campaigns within a 20-member team, driving enrolment of 20+ students into the company's flagship program."],
      skills: ["Digital campaigns", "Teamwork", "Content"] },
    { id: "role-mad", company: "Make a Difference", color: "#f7b483", dates: "June 2021 – July 2022", short: "MAD", title: "Academic Tutor", org: "",
      tags: ["Tutor", "Support Volunteer", "Documentation"],
      points: ["Developed materials for support tutoring as part of the MAD initiative in India across shelter homes and students between the age of 5 and 18."],
      skills: ["Tutoring", "Documentation and Slide Making", "Class Planning and material preps"] },
    { id: "role-hospitality", warm: true, company: "Hospitality", color: "#f6a56b", dates: "Feb 2025 - Now · Part-time", short: "Hospitality", title: "Kobe Wagyu Yakiniku · Subway · 21 Expresso", org: "Kobe Wagyu Yakiniku · Subway · 21 Expresso",
      tags: ["Part-time", "Teamwork", "Working under pressure"],
      pointsLabel: "",   // "" = bullets with no heading above them
      points: ["Busy services taught me to stay steady and decide what comes first.",
               "Good service depends on clear communication between kitchen, bar and floor.",
               "Keeping track of orders, drinks and tables at the same time.",
               "Turning up and being someone the team can count on."],
      venues: [{ n: "21 Expresso", r: "Waitress & runner", d: "Now" },          // <- add real dates here if you like, e.g. "2025 – now"
               { n: "Subway (various stores)", r: "Sandwich artist", d: "1 yr" },
               { n: "Kobe Wagyu Yakiniku", r: "FOH runner & bar staff", d: "1 yr" }],
      skills: ["Teamwork", "Multitasking", "Reliability"] }
  ],

  /* PROJECTS & TOOLS: things I built myself (websites, apps, frameworks).
     kind      "Tool" or "Project" (drives the filter)
     url       live link, shown as a button inside the pop-up
     protect   "studio" = the download is released by request instead of a link
     cta       optional button label (default "Visit site ↗")
     thumb     card thumbnail: a file in /images (e.g. "role-180dc-3.jpeg") or a full https:// URL.
               If left out, the site tries images/<id>-1.<ext>, then an automatic screenshot of url, then a title tile.
     thumbFit  "contain" for logos and icons (centred, not cropped)
     shot      "mshots" to prefer the WordPress screenshot service for this url */
  work: [
    { id: "tool-linkedin", kind: "Tool", tag: "Web App", title: "Social Media Post Studio",
      desc: "LinkedIn post and carousel studio, with live research, a voice picker and carousel slide-count control, plus a Canva carousel template. Shared with the company's permission: request a code from me to download the HTML, then paste it into your own Claude chat and ask it to run it as an artifact.",
      stack: ["Web app", "Live research", "Canva"],
      protect: "studio", thumb: "site-linkedin-generator-1.jpg",
      roles: ["role-export-connect"], under: [] },
    { id: "tool-export-dashboard", kind: "Tool", tag: "Dashboard", title: "Export Markets Dashboard",
      desc: "Looker Studio dashboard ranking export markets for a national horticulture strategy.",
      stack: ["Looker Studio", "Dashboard"],
      url: "https://datastudio.google.com/s/nf7FoOGAx7E", cta: "Open dashboard ↗", thumb: "role-export-connect-2.png",
      roles: ["role-export-connect"], under: [] },
    { id: "tool-evaluation", kind: "Tool", tag: "Framework", title: "Competency-Based Evaluation Framework",
      desc: "Evaluation system for 180 Degrees Consulting UTS aligned to club KPIs, enabling data-driven talent decisions.",
      stack: ["KPIs", "Process design", "People analytics"],
      thumb: "comp-frame-180.png",
      roles: ["role-180dc"], under: [] },
    { id: "proj-momentus-mo", kind: "Project", tag: "Chatbot", title: "Momentus Mo",
      desc: "Momentum-builder chatbot that helps someone get an idea out of their head and into something real. Mo asks about the idea, the problem and the stage, then hands back five tools or frameworks matched to that next step, plus a 48-hour commitment the founder sets for themselves. Built in Botpress.",
      stack: ["Botpress", "Conversational design", "AI chatbot", "Startup frameworks"],
      url: "https://cdn.botpress.cloud/webchat/v3.6/shareable.html?configUrl=https://files.bpcontent.cloud/2026/03/30/13/20260330132648-DYBJ81HU.json", cta: "Chat with Mo ↗",
      thumb: "momentus-mo.jpg",
      roles: [], under: ["Self-initiated"] },
    { id: "proj-debate", kind: "Project", tag: "Foruppo MVP", title: "Debatify",
      desc: "Debate-practice platform I led end to end at Foruppo in 2-week Agile sprints, delivered across three builds: an AI chatbot (Botpress), a topic resource library (WordPress) and a speaker transcript archive (Framer).",
      stack: ["Botpress", "WordPress", "Framer"],
      url: "https://debatify.framer.website", shot: "mshots",
      roles: ["role-foruppo"], under: [] },
    { id: "proj-career-crafter", kind: "Project", tag: "Web App", title: "Career Crafter",
      desc: "Co-built and launched a minimalist career product site on Product Hunt with a 10-member team during my Foruppo internship. Prototyped in Framer, final site built in WordPress.",
      stack: ["Framer prototype", "WordPress", "Product Hunt"],
      url: "https://careercrafter1.wordpress.com", shot: "mshots",
      roles: ["role-foruppo"], under: [] },
    { id: "proj-quibate", kind: "Project", tag: "Foruppo MVP", title: "Quibate",
      desc: "Product MVP website built at Foruppo in 2-week Agile sprints.",
      stack: ["Webflow", "Agile sprints"],
      url: "https://quibate.webflow.io",
      roles: ["role-foruppo"], under: [] },
    { id: "proj-voicebox", kind: "Project", tag: "Foruppo MVP", title: "VoiceBox",
      desc: "Product MVP website built at Foruppo in 2-week Agile sprints.",
      stack: ["Framer", "Agile sprints"],
      url: "https://voicebox.framer.website", thumb: "voicebox-icon.jpg",
      roles: ["role-foruppo"], under: [] },
    { id: "proj-plant-pals", kind: "Project", tag: "Build Along Template", title: "Plant Pals — PM Capstone",
      desc: "End-to-end project documentation: Project Charter, OKRs, SMART goals and Work Breakdown Structure for Google's accredited PM programme.",
      stack: ["Charter", "OKRs", "WBS"], thumb: "pm-icon.jpeg",
      roles: [], under: ["Google PM Certificate"] }

    /* TEDx websites (hidden for now): delete the comment markers to show them.
    ,{ id: "proj-tedxgecrit", kind: "Project", tag: "2022 – 2023", title: "TEDxGECRIT website",
      desc: "Official event website for the institution's first TEDx-licensed event.",
      stack: ["Website", "Event"], url: "https://tedxgecrit.vercel.app/",
      roles: ["role-tedx"], under: [] },
    { id: "proj-tedx-listing", kind: "Project", tag: "2022 – 2023", title: "TEDxGECRIT on TED.com",
      desc: "The event's official listing on the TEDx platform.",
      stack: ["TEDx", "Event"], url: "https://www.ted.com/tedx/events/54285",
      roles: ["role-tedx"], under: [] } */
  ],

  /* TOOLKIT PAGE: what each card shows, top to bottom.
     items = titles from "capabilities" or "toolkit" below (must match exactly; each one opens its pop-up).
             Use ["Exact title", "Shorter label"] to show a different name.
     proof = one short line saying where you have done it. Keep it true: it is what an interviewer will ask about. */
  skillsPage: {
    tech: [
      { items: [["Excel (Advanced / Pivot Tables)", "Excel (advanced, pivot tables)"]], proof: "Used at Export Connect and 180DC" },
      { items: ["Python", "SQL"], proof: "Master of Business Analytics and project work" },
      { items: ["Looker Studio"], proof: "Export Markets Dashboard, Export Connect" },
      { items: ["Tableau", "Power BI"], proof: "UTS projects" },
      { items: ["AI tools & agents", "Botpress"], proof: "Momentus Mo and Debatify chatbots, Post Studio" },
      { items: [["Web builders (Framer, Webflow, WordPress)", "Framer, Webflow, WordPress"]], proof: "Debatify, VoiceBox, Quibate, Career Crafter" }
    ],
    hard: [
      { items: ["Market research & analysis"], proof: "Ranked multiple priority crop–market combinations with a weighted scorecard" },
      { items: ["Structured problem-solving"], proof: "Turned ambiguous briefs into shipped MVPs at Foruppo" },
      { items: ["Process design"], proof: "Redesigned workflows for a 20+ member club, cutting analyst ramp-up time" },
      { items: ["Data-driven decisions"], proof: "Built a KPI-aligned competency framework at 180DC" },
      { items: ["Agile delivery"], proof: "Two-week sprints; Google Project Management courses" }
    ],
    soft: [
      { items: ["Stakeholder engagement"], proof: "Briefing slides for executives and 5 stakeholder reps at Export Connect" },
      { items: ["Leadership & team building"], proof: "Led 70 volunteers for TEDxGECRIT; grew Wizoona to 60+ members" },
      { items: ["Communication & documentation"], proof: "Run sheets and reports for TEDx; course notes for 3 UTS students" }
    ],
    also: ["Microsoft Office Suite", "Google Suite", "Canva", "GitHub & Vercel"]
  },

  /* LINKS: roles = ids from "roles" above, work = ids from "work" above,
     under = plain-text labels for sources that are not a role (a degree, a certificate...). */
  capabilities: [
    { t: "Structured problem-solving", g: "hard", d: "Ambiguous briefs turned into scoped, testable deliverables.", roles: ["role-export-connect", "role-180dc", "role-foruppo"], work: ["proj-momentus-mo"] },
    { t: "Data-driven decisions", g: "hard", d: "Evidence-led recommendations built on analytics tooling.", roles: ["role-export-connect", "role-180dc"], work: ["tool-export-dashboard", "tool-evaluation"] },
    { t: "Process design", g: "hard", d: "Workflows and onboarding that scale and survive hand-overs.", roles: ["role-180dc", "role-wizoona", "role-foruppo"], work: ["tool-evaluation"] },
    { t: "Stakeholder engagement", g: "soft", d: "Senior leadership, universities and cross-functional teams.", roles: ["role-export-connect", "role-180dc", "role-wizoona", "role-foruppo", "role-tedx"], work: ["tool-export-dashboard", "proj-debate"] },
    { t: "Agile delivery", g: "hard", d: "Sprints, MoSCoW, charters, OKRs and WBS; Google PM certified.", roles: ["role-foruppo", "role-export-connect"], work: ["proj-debate", "proj-career-crafter", "proj-quibate", "proj-voicebox", "proj-plant-pals"], under: ["Google PM Certificate"] },
    { t: "Change & risk", g: "hard", d: "Leadership transitions, team scaling and run-sheet discipline.", roles: ["role-wizoona", "role-tedx"], work: [] },
    { t: "Leadership & team building", g: "soft", d: "Founding, leading and growing teams, from 20 members to 70+.", roles: ["role-180dc", "role-wizoona", "role-foruppo", "role-tedx"], work: ["tool-evaluation"] },
    { t: "Communication & documentation", g: "soft", d: "Briefings, run sheets, slides and notes others can act on.", roles: ["role-export-connect", "role-tedx", "role-notetaking", "role-mad", "role-revertech", "role-hospitality"], work: [] },
    { t: "Market research & analysis", g: "hard", d: "Scoring models, interviews and case studies turned into ranked priorities.", roles: ["role-export-connect", "role-revertech"], work: ["tool-export-dashboard"] },
    { t: "Prioritising under pressure", g: "soft", d: "Staying steady in busy services and deciding what comes first.", roles: ["role-hospitality", "role-tedx"], work: [] }
  ],
  toolkit: [
    { t: "Python", under: ["MBAn, UTS", "Independent projects"] },
    { t: "SQL", under: ["MBAn, UTS projects"] },
    { t: "Power BI", under: ["MBAn, UTS projects"] },
    { t: "Tableau", under: ["MBAn, UTS projects"] },
    { t: "Looker Studio", roles: ["role-export-connect"], work: ["tool-export-dashboard"], under: ["MBAn, UTS projects"] },
    { t: "Excel (Advanced / Pivot Tables)", roles: ["role-export-connect", "role-180dc"], under: ["MBAn, UTS"] },
    { t: "Google Suite", roles: ["role-export-connect", "role-foruppo"], work: ["proj-plant-pals"], under: ["Google PM Certificate"] },
    { t: "Microsoft Office Suite", roles: ["role-180dc", "role-export-connect"] },
    { t: "AI tools & agents", roles: ["role-export-connect", "role-foruppo"], work: ["tool-linkedin", "proj-momentus-mo", "proj-debate"], under: ["Self-initiated"] },
    { t: "Botpress", roles: ["role-foruppo"], work: ["proj-momentus-mo", "proj-debate"], under: ["Self-initiated"] },
    { t: "Web builders (Framer, Webflow, WordPress)", roles: ["role-foruppo"], work: ["proj-debate", "proj-career-crafter", "proj-quibate", "proj-voicebox"] },
    { t: "GitHub & Vercel", under: ["Independent projects"] },
    { t: "Canva", roles: ["role-export-connect"], work: ["tool-linkedin"] }
  ],

  education: [
    { t: "Master of Business Analytics", s: "University of Technology Sydney", img: "edu-uts.webp", d: "Feb 2025 – Dec 2026", n: "GPA 6.31 / 7.0  (WAM = 80.80) · Business Analytics, Data-Driven Decision Making, Strategic Management" },
    { t: "BTech, Computer Science Engineering", s: "Rajiv Gandhi Institute of Technology, India", img: "edu-rit.jpeg", d: "Oct 2020 – Jun 2024", n: "GPA 7.86 / 10 · First Class · Data Structures, Systems Thinking, Information Management" }
  ],
  /* ENGLISH TESTS: fill in score (and date) to show the English card on the Education page.
     max = the test maximum (PTE 90, IELTS 9). While score is null the card stays hidden. */
  english: [
    { t: "PTE Academic",  score: 89, max: 90, date: "Dec 2026" },   // e.g. score: 79, date: "Mar 2026"
    { t: "IELTS Academic", score: 8, max: 9,  date: "Dec 2024" }    // e.g. score: 7.5, date: "Aug 2025"
  ],
  /* CERTIFICATES
     g = which theme panel: "pm" (project management), "career" or "vol" (volunteering & leadership).
     group + sh = certificates with the same group collapse into one row; sh is the short chip label.
     t = name, by = issuer, score = optional, date = shown on the tile (e.g. "Apr 2025"),
     img = optional file name in /images (e.g. "cert-agile-project-management.jpeg").
     With an img, the tile shows a small thumbnail that opens bigger on click.
     To add one: drop the image in /images, then fill in img and date on the line below.
     (PDF? Save or export it as a .png or .jpg first.) */
  certs: [
{ g: "vol", t: "UTS SOUL Badge & Award: Volunteering", by: "UTS", score: "", date: "Nov 2026", img: "cert-soul-award-uts.png" },
{ g: "vol", t: "UTS BUILD: Volunteering", by: "UTS", score: "", date: "Nov 2025", img: "cert-uts-build.png" },
{ g: "vol", t: "batyr 2025 Student Ambassador", by: "batyr · UTS", score: "", date: "Nov 2025", img: "cert-batyr-student-ambassador.png" },
{ g: "pm", group: "Google Project Management Certificate", sh: "Agile", t: "Agile Project Management", by: "Google", score: "95.50%", date: "Apr 2025", img: "cert-agile-project-management.jpeg" },
{ g: "career", t: "WIL to Work Program 2025", by: "UTS Careers", score: "", date: "Mar 2025", img: "cert-wil-to-work.png" },
{ g: "pm", group: "Google Project Management Certificate", sh: "Execution", t: "Project Execution: Running the Project", by: "Google", score: "96.48%", date: "Dec 2024", img: "cert-google-project-execution.jpeg" },
{ g: "pm", t: "NPTEL: Project Management", by: "NPTEL", score: "60%", date: "May 2024", img: "cert-nptel-pm.png" },
{ g: "pm", group: "Google Project Management Certificate", sh: "Planning", t: "Project Planning: Putting It All Together", by: "Google", score: "99.00%", date: "Jan 2024", img: "cert-google-project-planning.jpeg"},
{ g: "pm", group: "Google Project Management Certificate", sh: "Initiation", t: "Project Initiation: Starting a Successful Project", by: "Google", score: "99.45%", date: "Nov 2023", img: "cert-google-project-initiation.jpeg" },
{ g: "pm", group: "Google Project Management Certificate", sh: "Foundations", t: "Foundations of Project Management", by: "Google", score: "91.53%", date: "Oct 2023", img: "cert-google-pm-foundations.jpeg" },
{ g: "vol", t: "TED Organizer for TEDxGECRIT 2023", by: "TED", score: "", date: "Sept 2023", img: "cert-ted.jpeg" },
{ g: "vol", t: "Academic Support Volunteer", by: "Make a Difference (MAD)", score: "", date: "July 2022", img: "cert-mad.png" }
  ]
};
