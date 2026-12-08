/* =====================================================================
   CAREER MILESTONES: the "Career Milestones" timeline on the Resume page.
   ---------------------------------------------------------------------
   Jobs, promotions, awards, degrees, certifications: anything worth a
   line on your career timeline.

   Put the NEWEST milestone at the TOP of the list.

   type is one of:  "role"  "award"  "education"  "milestone"
   (it sets the small label and icon colour on the timeline)
   ---------------------------------------------------------------------
   TEMPLATE (copy, paste right under  window.MILESTONES = [  and fill in)
   ---------------------------------------------------------------------
  {
    type: "role",
    date: "01/2027 – Present",
    title: "Senior Hardware Engineer",
    org: "Company name",
    place: "Nairobi, Kenya",
    summary: "One sentence on what the role or milestone is.",
    points: [                             // optional bullet points
      "Something you achieved.",
    ],
    projects: ["hewasense", "songa-hub"], // optional: project ids from data/projects.js
    link: ["Read more", "https://..."],   // optional
  },
   ===================================================================== */

window.MILESTONES = [
  {
    type: "role",
    date: "01/2026 – Present",
    title: "Full-Stack Hardware Engineer",
    org: "Geviton Enterprises Limited",
    place: "Nairobi, Kenya",
    summary:
      "Lead end-to-end architecture and deployment of production embedded and IoT systems across industrial telemetry, EV infrastructure and environmental intelligence.",
    points: [
      "Own the complete hardware and firmware architecture.",
      "Manage the transition from MVP to design for manufacture.",
      "Design scalable RTOS-based industrial firmware.",
      "Lead deployment, validation, debugging and production support.",
      "Supervise junior engineers and university attachés.",
    ],
    projects: ["songa-jinko", "songa-hub", "hewasense"],
  },
  {
    type: "award",
    date: "12/2025",
    title: "Professional Excellence Award, School of Engineering",
    org: "Dedan Kimathi University of Technology Alumni Association (DeKUTAA)",
    place: "Nyeri, Kenya",
    summary:
      "Presented by Prof. Eng. Peter Muchiri, Vice Chancellor of DeKUT, at the first DeKUTAA Alumni Gala Dinner. I was the first recipient of the award, and was later featured as Alumni Spotlight 001.",
    link: ["Read the alumni spotlight", "https://alumni.dkut.ac.ke/featured-alumni/cmocshwzt0007bqvo3uup8deo"],
  },
  {
    type: "role",
    date: "01/2025 – 12/2025",
    title: "Embedded Hardware Engineer",
    org: "Geviton Enterprises Limited",
    place: "Nairobi, Kenya",
    summary:
      "Designed and deployed resilient embedded hardware and firmware for healthcare, industrial monitoring and IoT infrastructure.",
    points: [
      "Production-grade PCB design and firmware development.",
      "OTA firmware update infrastructure.",
      "Multi-protocol industrial communication systems.",
      "Cloud-connected telemetry architectures.",
      "Client deployment and technical support.",
    ],
    projects: ["openhap", "akuh-hmi", "rafu-cold-chain"],
  },
  {
    type: "role",
    date: "01/2024 – 12/2024",
    title: "Embedded Systems Graduate Trainee",
    org: "Geviton Enterprises Limited",
    place: "Nairobi, Kenya",
    summary:
      "Prototyped embedded products, wrote firmware, designed and assembled PCBs and supported field deployment under senior engineering supervision.",
    points: [
      "Turned prototypes into deployable MVPs.",
      "Helped prepare designs for manufacture.",
      "Took part in product testing, deployment and quality control.",
      "Developed low-power telemetry firmware.",
    ],
    projects: ["beehappy", "etalking"],
  },
  {
    type: "education",
    date: "05/2019 – 12/2023",
    title: "BSc Electrical and Electronic Engineering, Second Class Honours (Upper Division)",
    org: "Dedan Kimathi University of Technology",
    place: "Nyeri, Kenya",
    summary:
      "Member of the IEEE DeKUT Chapter, Technocrats, the Innovators Club and the EVs Center.",
  },
  {
    type: "milestone",
    date: "05/2023",
    title: "Final-year project: Smart Electric Vehicle Wireless Charging System (SevWCS)",
    org: "Department of Electrical and Electronic Engineering, DeKUT",
    place: "Nyeri, Kenya",
    summary:
      "A three-person project. I designed the transmitter and receiver subsystems, evaluated performance across coil-separation distances, simulated the system in Proteus 8 and built and tested the prototype.",
  },
  {
    type: "role",
    date: "02/2023 – 05/2023",
    title: "Embedded Systems Attaché",
    org: "Center for Development of Electronic Devices (CDED)",
    place: "Nyeri, Kenya",
    summary:
      "Developed an electronic prepaid water meter: breadboard prototyping with off-the-shelf parts, an alpha prototype for exhaustive testing, and the PCB design.",
  },
  {
    type: "role",
    date: "02/2022 – 05/2022",
    title: "Commercial Attaché",
    org: "Relcon Power Systems Limited",
    place: "Nairobi, Kenya",
    summary:
      "Worked on a full-scale commercial electrical installation at 316 Upperhill Chambers, 7th floor.",
  },
  {
    type: "award",
    date: "03/2019",
    title: "Best Performing Day Scholar, Machakos County",
    org: "KCSE 2018",
    place: "Machakos, Kenya",
    summary: "Best day-scholar student in Machakos County in the 2018 KCSE examinations.",
  },
  {
    type: "education",
    date: "02/2015 – 12/2018",
    title: "Kenya Certificate of Secondary Education: B+ (72 points)",
    org: "St. Joseph's Secondary School, Katheka",
    place: "Machakos, Kenya",
    summary: "",
  },
];
