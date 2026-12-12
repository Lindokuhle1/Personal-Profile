import type { PortfolioProject } from "../types/content";

export const projects: PortfolioProject[] = [
  {
    slug: "south-african-weather-data-pipeline",
    name: "South African Weather Data Pipeline",
    type: "Featured data engineering project",
    summary:
      "A Python pipeline concept for collecting, validating and storing weather data for major South African cities.",
    details:
      "The project brings together API ingestion, transformation, data quality checks and PostgreSQL storage, with a dashboard for exploring historical weather measurements. Authentication, role-based access, city-level access and exports are included in the requested feature scope; implementation status and public links can be added as the project is finalised.",
    technologies: [
      "Python",
      "Pandas",
      "PostgreSQL",
      "SQLAlchemy",
      "Docker",
      "Streamlit",
      "REST APIs",
      "Pytest",
    ],
    features: [
      "Open-Meteo API extraction for major South African cities.",
      "Transformation and validation before storing structured measurements.",
      "PostgreSQL-backed historical weather data.",
      "Dashboard visualisation, data quality monitoring and report exports.",
      "Authentication, role-based access and city-based data access in scope.",
    ],
    architecture: [
      "Open-Meteo API",
      "Python ingestion",
      "Pandas transformation",
      "Data validation",
      "PostgreSQL",
      "Analytics dashboard",
    ],
    status: "Project details supplied; implementation status to confirm",
  },
  {
    slug: "battery-telemetry-analytics",
    name: "Battery Telemetry & Performance Analytics",
    type: "Professional technical experience",
    summary:
      "Telemetry investigations and battery performance analysis in support of connected battery system operations.",
    details:
      "This entry describes professional analytical work and experience, not a separately developed commercial product. It covers telemetry monitoring, connectivity investigations, battery metrics and SQL-based data quality analysis.",
    technologies: [
      "Python",
      "SQL",
      "Snowflake",
      "Pandas",
      "Telemetry systems",
    ],
    features: [
      "Telemetry and connectivity monitoring.",
      "State of Charge and State of Health analysis.",
      "Voltage, temperature and energy input/output investigations.",
      "Missing telemetry and data quality investigations.",
      "SQL-based analysis of operational telemetry.",
    ],
    status: "Professional experience",
    professionalExperience: true,
  },
];

export const personalProjects: PortfolioProject[] = [];
