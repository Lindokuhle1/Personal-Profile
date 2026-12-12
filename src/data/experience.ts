import type { ExperienceEntry } from "../types/content";

export const experience: ExperienceEntry[] = [
  {
    company: "Balancell",
    role: "Telematics & Data Analytics Specialist",
    location: "Cape Town, South Africa",
    period: "Current",
    summary:
      "Supporting connected lithium-ion battery monitoring through telemetry operations, data investigations and performance analysis.",
    responsibilities: [
      "Monitor telemetry from connected lithium-ion battery systems.",
      "Investigate connectivity issues and missing, delayed or inconsistent telemetry records.",
      "Analyse State of Charge (SoC), State of Health (SoH), voltage, temperature and energy measurements.",
      "Perform data validation and troubleshoot telemetry issues.",
      "Develop Python scripts and analytical tools, and support operational reporting.",
      "Use SQL and Snowflake for telemetry data investigations.",
    ],
    technologies: ["Python", "SQL", "Snowflake", "Telemetry platforms"],
    achievements: [],
    current: true,
  },
];

export const previousExperience: ExperienceEntry[] = [];
