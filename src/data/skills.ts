import type { SkillGroup } from "../types/content";

export const skillGroups: SkillGroup[] = [
  {
    category: "Programming",
    description: "Languages used across application and data work.",
    skills: ["Python", "SQL", "Java", "C#"],
  },
  {
    category: "Backend development",
    description: "Building maintainable services and application interfaces.",
    skills: ["Flask", "REST APIs", "Clean Architecture", "SQLAlchemy"],
  },
  {
    category: "Data engineering",
    description: "Preparing dependable data for analysis and decision-making.",
    skills: [
      "Pandas",
      "PostgreSQL",
      "Data pipelines",
      "ETL / ELT",
      "Data validation",
      "Data modelling",
    ],
  },
  {
    category: "Databases",
    description: "Relational and cloud data platforms.",
    skills: ["PostgreSQL", "Microsoft SQL Server", "Snowflake"],
  },
  {
    category: "Cloud & DevOps",
    description: "Tools and services for delivery and connected systems.",
    skills: [
      "Microsoft Azure",
      "Azure Functions",
      "Azure Event Hubs",
      "Docker",
      "Git",
      "GitHub",
      "CI / CD",
    ],
  },
  {
    category: "Analytics & visualisation",
    description: "Exploring data and communicating findings clearly.",
    skills: ["Power BI", "Streamlit", "Plotly", "Data analytics", "Dashboards"],
  },
  {
    category: "IoT & energy technology",
    description: "Connected devices, battery systems and telemetry.",
    skills: [
      "Battery Management Systems",
      "Lithium-ion battery monitoring",
      "MQTT",
      "Telemetry systems",
      "ThingsBoard",
      "Battery performance analytics",
    ],
  },
  {
    category: "Mobile development",
    description: "Foundational Android application development.",
    skills: ["Java", "Android Studio"],
  },
];
