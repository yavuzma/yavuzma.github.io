// Single source of truth for everything that appears on the CV.
// The home page, the /cv page and the generated PDF (scripts/build-cv.tsx) all read from here,
// so a fact changes in one place only. Project write-ups live in ./projects.ts.

export const cvFileName = "Muhammet-Ali-Yavuz-CV.pdf";
export const cvHref = `/${cvFileName}`;

export const profile = {
    name: "Muhammet Ali Yavuz",
    title: "Naval Architect and Ocean Engineer",
    location: "Lisbon, Portugal",
    email: "yavuzmu21@itu.edu.tr",
    website: { label: "yavuzma.github.io", url: "https://yavuzma.github.io" },
    linkedin: { label: "linkedin.com/in/yavuzitu", url: "https://www.linkedin.com/in/yavuzitu" },
    github: { label: "github.com/yavuzma", url: "https://github.com/yavuzma" },
    // One factual paragraph: what I do, with what, and where. No adjectives about myself.
    summary:
        "Naval architect and ocean engineer (B.Sc. Shipbuilding and Ocean Engineering, Istanbul Technical University, 2026), currently a research trainee at CENTEC, Instituto Superior Técnico, in Lisbon. My work combines CFD in STAR-CCM+, ANSYS Fluent and OpenFOAM with comparison against experimental data, and Python-based automation of laboratory equipment. At CENTEC I work on CFD modelling of turbulent propeller-wake interaction and the hydroacoustic characterization of a propeller operating in the wake of a submerged body.",
};

export type EducationEntry = {
    degree: string;
    school: string;
    schoolUrl?: string;
    location: string;
    period: string;
    grade?: { label: string; value: string; scale: string };
    details: string[];
    clubs?: string[];
    // Shown on the site's education card and the PDF CV (not on the /cv web page).
    honours?: string[];
    // Shown on the site's education card and the PDF CV (not on the /cv web page).
    thesis?: { title: string; url: string };
    verify?: { url: string; code: string };
};

// One line for the CV: grade first, then the details.
export const educationLine = (e: EducationEntry) =>
    [...(e.grade ? [`${e.grade.label} ${e.grade.value} / ${e.grade.scale}`] : []), ...e.details].join("  ·  ");

export const education: EducationEntry[] = [
    {
        degree: "B.Sc. Shipbuilding and Ocean Engineering",
        school: "Istanbul Technical University",
        schoolUrl: "https://www.itu.edu.tr/en",
        location: "Istanbul, Türkiye",
        period: "Sep 2021 - Aug 2026",
        grade: { label: "GPA", value: "3.25", scale: "4.00" },
        details: ["5-year programme including a 1-year English preparatory year"],
        clubs: ["ITU Shipbuilding Engineering Club"],
        honours: ["Graduated with Honours, ranking second in the programme."],
        thesis: {
            title: "Concept and Preliminary Design of TCSG FISILTI, a 69.5 m Multi-Mission Coast Guard Vessel",
            url: "/docs/TCSG_FISILTI_Graduation_Thesis.pdf",
        },
    },
    {
        degree: "ATHENS Exchange Programme (TUD14)",
        school: "Delft University of Technology",
        schoolUrl: "https://www.tudelft.nl/en/",
        location: "Delft, Netherlands",
        period: "14-21 Mar 2026",
        grade: { label: "Local mark", value: "9", scale: "10" },
        details: ["Computer Aided Analysis & Optimization of Sustainable Electrical Power Systems"],
        verify: { url: "https://register.athensnetwork.eu/verify", code: "BN22-JYBT-79WV-HDCV" },
    },
];

export type Vessel = { name: string; type?: string; imo?: string; url?: string };

export type ExperienceEntry = {
    role: string;
    org: string;
    orgUrl?: string;
    period: string;
    current: boolean;
    employment?: "Full-time";
    context?: string;
    // Short note shown on the /cv web page only.
    cvNote?: string;
    // Shown on the site and in the PDF CV.
    bullets: string[];
    // Shorter wording for the /cv web page; falls back to `bullets`.
    cvBullets?: string[];
    vessels?: Vessel[];
};

export const experience: ExperienceEntry[] = [
    {
        role: "Research Trainee (Erasmus+)",
        org: "CENTEC, Instituto Superior Técnico",
        orgUrl: "http://www.centec.tecnico.ulisboa.pt/en/centec/personnel.aspx?id=2",
        period: "Sep 2026 - Present",
        current: true,
        employment: "Full-time",
        context: "Centre for Marine Technology and Ocean Engineering, University of Lisbon.",
        bullets: [
            "CFD modelling of turbulent propeller-wake interaction.",
            "Hydroacoustic characterization of a propeller operating in the wake of a submerged body.",
        ],
    },
    {
        role: "Junior Researcher",
        org: "ITUKAT",
        orgUrl: "https://itukat.itu.edu.tr/en/home/",
        period: "Aug 2025 - Present",
        current: true,
        context: "Experimental hydrodynamics and hydroacoustics under cavitating and non-cavitating conditions.",
        cvNote: "Confidential projects; described by method.",
        bullets: [
            "Measured forces, moments, pressure and underwater noise on submerged body models with and without propellers.",
            "Used particle image velocimetry (PIV) to investigate vortex-vortex interactions in the wakes of vertically stacked hydrofoils with different section profiles, and characterised the associated underwater noise.",
            "Measured propeller thrust and torque to generate open-water performance curves, and used acoustic measurements to characterise propeller noise.",
            "Contributed to experimental investigations of artificial supercavitation in the cavitation tunnel.",
            "Developed two laboratory control applications, one for the servomotors of a counter-rotating propeller (CRP) dynamometer and one for an Alicat mass flow controller.",
            "Conducted CFD analysis in ANSYS Fluent and OpenFOAM to predict hydrodynamic forces and moments and compared the results with experimental measurements.",
        ],
        cvBullets: [
            "Force and moment analysis in CFD simulations, validated against experimental (EFD) data.",
            "Development of control and automation algorithms for engineering applications.",
        ],
    },
    {
        role: "Junior Researcher",
        org: "ITU Ata Nutku Towing Tank",
        orgUrl: "https://www.linkedin.com/company/ituatanutku/",
        period: "Mar 2024 - Jul 2026",
        current: false,
        context: "Participated in model-scale towing tank experiments covering the following.",
        bullets: [
            "Wake surveys: Pitot-tube measurements of the ship wake at the propeller plane.",
            "Resistance and self-propulsion: Dynamometer-based tests, including resistance comparisons between bare-hull and appended configurations.",
            "Seakeeping: Model response tests at different wave headings and frequencies, including acceleration measurements and response amplitude operator (RAO) analysis.",
            "Submerged-body hydrodynamics: Tests on free-surface effects at shallow submergence and captive tests using a Vertical Planar Motion Mechanism (VPMM).",
        ],
        cvBullets: [
            "Observed resistance, propulsion and seakeeping experiments and towing-tank test procedures.",
        ],
    },
    {
        role: "Production Engineering Intern",
        org: "Anadolu Shipyard",
        orgUrl: "https://www.anadolushipyard.com/",
        period: "Jun 2026",
        current: false,
        employment: "Full-time",
        context: "Naval shipyard; combat and navigation systems are confidential, so this covers propulsion, assembly and quality work.",
        bullets: [
            "Documented GE LM2500 gas turbine installation on a combined diesel and gas turbine (CODAG) propulsion system, covering foundation mounting and precision turbine-to-gearbox coupling alignment.",
            "Followed fixed-pitch propeller and shaft-line work on a landing craft, including the use of optical references and a taut wire to establish the shaft centreline.",
            "Observed controllable-pitch propeller (CPP) blade assembly, including elongation-controlled bolt tightening, thread inspection and non-destructive crack testing.",
            "Examined shipboard HVAC and chilled-water systems, including air-handling units, heating and cooling coils, and central chillers.",
        ],
        cvBullets: [
            "Gas turbine (GE LM2500) foundation mounting and precision coupling alignment.",
            "Propeller shaft line alignment; CPP blade-bolt assembly with elongation-controlled tightening and NDT.",
        ],
        vessels: [
            { name: "T.C.G. 161-166", type: "New-type landing craft" },
            { name: "T.C.G. 516 · 519 · 522", type: "I-class frigate (MİLGEM)" },
        ],
    },
    {
        role: "Production Engineering Intern",
        org: "Beşiktaş Shipyard",
        orgUrl: "https://www.besiktasshipyard.com/",
        period: "Aug - Sep 2024",
        current: false,
        employment: "Full-time",
        bullets: [
            "Assisted with a main-engine overhaul by cleaning piston-rod stuffing box housings and followed the inspection and refitting of main bearings.",
            "Tracked auxiliary machinery maintenance, including cylinder liner installation on diesel generators, alternator cleaning and servicing of hydraulic power packs and service-air compressors.",
            "Followed freshwater pump reassembly, renewal of ballast and seawater piping, and inspection and pressure testing of shipboard valves.",
            "Documented the hydraulic removal of a 43-tonne propeller and followed stern-tube seal replacement and bow thruster disassembly.",
        ],
        cvBullets: [
            "Main engine, hydraulic and generator maintenance; compressor and ballast pump overhaul.",
        ],
        vessels: [
            { name: "TENDUA", imo: "9299862", url: "https://www.marinetraffic.com/en/ais/details/ships/imo:9299862" },
            { name: "MARAN POSEIDON", imo: "9402926", url: "https://www.marinetraffic.com/en/ais/details/ships/imo:9402926" },
            { name: "ALRAR", imo: "9284013", url: "https://www.marinetraffic.com/en/ais/details/ships/imo:9284013" },
        ],
    },
    {
        role: "Mechanical Engineering Intern",
        org: "Mensa Makina",
        orgUrl: "https://www.mensamakina.com/",
        period: "Sep 2023",
        current: false,
        employment: "Full-time",
        bullets: [
            "Designed a ventilation and filtration system for a sheet-metal processing line.",
            "Fabricated duct sections, flanges and installed the ventilation system on site.",
        ],
        cvBullets: [
            "Designed, fabricated and installed a ventilation system for a sheet-metal processing line.",
        ],
    },
];

export const skills: { label: string; items: string[] }[] = [
    { label: "CFD & analysis", items: ["OpenFOAM", "ANSYS (Fluent, APDL)", "STAR-CCM+", "MAXSURF", "High Performance Computing (HPC)"] },
    { label: "Design", items: ["SolidWorks", "Rhinoceros 3D", "AutoCAD", "ANSYS (Design Modeler, SpaceClaim)"] },
    { label: "Programming", items: ["Python", "MATLAB", "C++", "C", "Arduino", "Linux"] },
];

export const languages: { name: string; level: string }[] = [
    { name: "Turkish", level: "Native" },
    { name: "English", level: "C1" },
    { name: "German", level: "B1 (telc)" },
];

export type CertificateDetail = {
    image: string;
    alt: string;
    title: string;
    subtitle: string;
    recipient: string;
    body: string;
    signatories: { name: string; role: string }[];
    note?: string;
};

export type Certification = {
    name: string;
    issuer: string;
    // Compact label for the /cv web page.
    short: string;
    date?: string;
    url?: string;
    certificate?: CertificateDetail;
};

export const certifications: Certification[] = [
    {
        name: "Submarine Technology and Design Training (26 h)",
        issuer: "GMO Student Commission",
        short: "Submarine Technology and Design (GMO, 26 h)",
        date: "Oct - Nov 2024",
        certificate: {
            image: "/images/certificates/submarine-technology-design-gmo.png",
            alt: "Certificate of attendance for the GMO Submarine Technology and Design Training",
            title: "Certificate of Attendance",
            subtitle: "Submarine Technology and Design Training",
            recipient: "Mr. Muhammet Ali Yavuz",
            body: "Has earned this certificate by attending the 26-hour Submarine Technology and Design Training, organized by the GMO Student Commission on 26-27 October and 23-24 November 2024, and delivered by Asst. Prof. Dr. Munir Cansın Özden.",
            signatories: [
                { name: "Asst. Prof. Dr. Munir Cansın Özden", role: "Instructor" },
                { name: "Bülent Hüseyinoğlu", role: "Chairman of the Board, GMO" },
            ],
            note: "GMO: Chamber of Naval Architects and Marine Engineers of Türkiye (Gemi Mühendisleri Odası). Translated from the Turkish original shown above.",
        },
    },
    { name: "Certified SolidWorks Associate (CSWA)", issuer: "Dassault Systèmes", short: "SolidWorks CSWA", date: "Sep 2023", url: "https://cv.virtualtester.com/qr/?b=SLDWRKS&i=C-9JG2FEML5U" },
    { name: "telc Deutsch B1", issuer: "telc", short: "telc Deutsch B1", date: "Jun 2023", url: "https://results.telc.net/qr/JfgH5TJpT96WF1qbG0pVcwnzx5BYe0eNiHHrqN_Mq3Lnsl3NNCVKvam7jM_xm5zr" },
    { name: "Scientific Computing with Python", issuer: "freeCodeCamp", short: "Python (freeCodeCamp)", date: "Jul 2023", url: "https://www.freecodecamp.org/certification/muhali-itu/scientific-computing-with-python-v7" },
    { name: "AutoCAD", issuer: "Autodesk", short: "AutoCAD (Autodesk)", date: "Sep 2023", url: "https://www.coursera.org/account/accomplishments/verify/LXRP49PG83TZ" },
    { name: "Arduino", issuer: "Udemy", short: "Arduino (Udemy)", date: "Jan 2025", url: "https://www.udemy.com/certificate/UC-74396a11-d4a8-4924-947b-f6af469f287e/" },
];

export const memberships = [{ name: "SNAME", role: "Student Member", full: "Society of Naval Architects & Marine Engineers", url: "https://www.sname.org" }];

export const activities = ["ITU Shipbuilding Engineering Club"];

export const interests = ["Hydrodynamics", "Hydroacoustics", "Propeller and ship design", "Marine and autonomous systems", "AI Applications for Marine Engineering", "Digital Twin"];
