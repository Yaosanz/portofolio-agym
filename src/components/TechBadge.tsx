import classNames from "classnames";
import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import {
  SiApachekafka,
  SiBootstrap,
  SiCss3,
  SiDocker,
  SiExpress,
  SiFigma,
  SiFilament,
  SiFlask,
  SiGo,
  SiGooglecloud,
  SiGithubactions,
  SiHtml5,
  SiInertia,
  SiJavascript,
  SiJenkins,
  SiJson,
  SiJsonwebtokens,
  SiKotlin,
  SiLaravel,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNodedotjs,
  SiOdoo,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiRabbitmq,
  SiReact,
  SiTensorflow,
  SiTypescript,
  SiXml,
} from "react-icons/si";
import {
  TbApi,
  TbBrandWindows,
  TbBraces,
  TbBug,
  TbBuildingFactory2,
  TbCloudComputing,
  TbCode,
  TbDatabaseImport,
  TbFileCode,
  TbGauge,
  TbGitBranch,
  TbHeadset,
  TbNetwork,
  TbRelationManyToMany,
  TbRoute,
  TbServer,
  TbShieldCheck,
  TbTestPipe,
  TbTool,
} from "react-icons/tb";

import styles from "./TechBadge.module.scss";

type TechVisual = { icon: IconType; color: string };

const techVisuals: Record<string, TechVisual> = {
  Python: { icon: SiPython, color: "#3776ab" },
  PHP: { icon: SiPhp, color: "#777bb4" },
  Go: { icon: SiGo, color: "#00add8" },
  JavaScript: { icon: SiJavascript, color: "#d7b600" },
  TypeScript: { icon: SiTypescript, color: "#3178c6" },
  HTML: { icon: SiHtml5, color: "#e34f26" },
  CSS: { icon: SiCss3, color: "#1572b6" },
  Laravel: { icon: SiLaravel, color: "#ff2d20" },
  Flask: { icon: SiFlask, color: "#64748b" },
  "Express.js": { icon: SiExpress, color: "#64748b" },
  "Node.js": { icon: SiNodedotjs, color: "#5fa04e" },
  NestJS: { icon: SiNestjs, color: "#e0234e" },
  "REST API": { icon: TbApi, color: "#0891b2" },
  ORM: { icon: TbRelationManyToMany, color: "#8b5cf6" },
  JWT: { icon: SiJsonwebtokens, color: "#d946ef" },
  PostgreSQL: { icon: SiPostgresql, color: "#4169e1" },
  MySQL: { icon: SiMysql, color: "#4479a1" },
  MongoDB: { icon: SiMongodb, color: "#47a248" },
  JSONB: { icon: SiJson, color: "#64748b" },
  "Data Pipelines": { icon: TbRoute, color: "#0f9f8f" },
  "Google Cloud Platform": { icon: SiGooglecloud, color: "#4285f4" },
  GCP: { icon: SiGooglecloud, color: "#4285f4" },
  "Cloud Run": { icon: SiGooglecloud, color: "#4285f4" },
  "Compute Engine": { icon: TbServer, color: "#4285f4" },
  Docker: { icon: SiDocker, color: "#2496ed" },
  "GitHub Actions": { icon: SiGithubactions, color: "#2088ff" },
  Jenkins: { icon: SiJenkins, color: "#d24939" },
  "CI/CD": { icon: TbGitBranch, color: "#0f9f8f" },
  Odoo: { icon: SiOdoo, color: "#714b67" },
  ERP: { icon: TbBuildingFactory2, color: "#f97316" },
  QWeb: { icon: TbFileCode, color: "#714b67" },
  "JSON-RPC": { icon: TbBraces, color: "#64748b" },
  Filament: { icon: SiFilament, color: "#f59e0b" },
  Postman: { icon: SiPostman, color: "#ff6c37" },
  "Unit Testing": { icon: TbTestPipe, color: "#8b5cf6" },
  "API Testing": { icon: TbApi, color: "#ff6c37" },
  Debugging: { icon: TbBug, color: "#ef4444" },
  "Rate Limiting": { icon: TbGauge, color: "#0f9f8f" },
  Kafka: { icon: SiApachekafka, color: "#64748b" },
  "Apache Kafka": { icon: SiApachekafka, color: "#64748b" },
  RabbitMQ: { icon: SiRabbitmq, color: "#ff6600" },
  XML: { icon: SiXml, color: "#e87924" },
  Figma: { icon: SiFigma, color: "#a259ff" },
  Bootstrap: { icon: SiBootstrap, color: "#7952b3" },
  "Bootstrap Studio": { icon: SiBootstrap, color: "#7952b3" },
  TensorFlow: { icon: SiTensorflow, color: "#ff6f00" },
  Kotlin: { icon: SiKotlin, color: "#7f52ff" },
  React: { icon: SiReact, color: "#149eca" },
  "Inertia.js": { icon: SiInertia, color: "#9553e9" },
  xAPI: { icon: TbCloudComputing, color: "#0891b2" },
  Windows: { icon: TbBrandWindows, color: "#0078d4" },
  Linux: { icon: SiLinux, color: "#fcc624" },
  "Network Administration": { icon: TbNetwork, color: "#0891b2" },
  "Server Management": { icon: TbServer, color: "#64748b" },
  "Data Security": { icon: TbShieldCheck, color: "#10b981" },
  "Backup Solutions": { icon: TbDatabaseImport, color: "#8b5cf6" },
  Troubleshooting: { icon: TbTool, color: "#f59e0b" },
  "Technical Support": { icon: TbHeadset, color: "#06b6d4" },
};

function normalizeTechName(name: string) {
  if (/^Laravel\b/.test(name)) return "Laravel";
  if (/^PHP\b/.test(name)) return "PHP";
  if (/^React\b/.test(name)) return "React";
  return name;
}

interface TechBadgeProps {
  name: string;
  compact?: boolean;
  className?: string;
}

export function TechBadge({ name, compact = false, className }: TechBadgeProps) {
  const visual = techVisuals[normalizeTechName(name)] ?? { icon: TbCode, color: "var(--brand-on-background-medium)" };
  const Logo = visual.icon;
  const style = { "--tech-color": visual.color } as CSSProperties;

  return (
    <span className={classNames(styles.badge, compact && styles.compact, className)} style={style}>
      <Logo className={styles.logo} aria-hidden="true" focusable="false" />
      <span>{name}</span>
    </span>
  );
}
