"use client";

import type { CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { FaAws, FaDocker, FaGithub, FaNodeJs } from "react-icons/fa";
import type { IconType } from "react-icons";
import {
  SiApacheairflow,
  SiApachekafka,
  SiArgo,
  SiDatabricks,
  SiGithubactions,
  SiGrafana,
  SiKubernetes,
  SiMlflow,
  SiOpenai,
  SiPostgresql,
  SiPrometheus,
  SiPython,
  SiSnowflake,
  SiTerraform,
} from "react-icons/si";

type StackIcon = {
  Icon: IconType;
  color: string;
  label: string;
};

const iconConfigs: StackIcon[] = [
  { Icon: SiKubernetes, color: "#326CE5", label: "Kubernetes" },
  { Icon: SiArgo, color: "#EF7B4D", label: "Argo CD" },
  { Icon: FaDocker, color: "#2496ED", label: "Docker" },
  { Icon: SiTerraform, color: "#844FBA", label: "Terraform" },
  { Icon: FaAws, color: "#FF9900", label: "AWS" },
  { Icon: SiDatabricks, color: "#FF3621", label: "Databricks" },
  { Icon: SiSnowflake, color: "#29B5E8", label: "Snowflake" },
  { Icon: SiApacheairflow, color: "#017CEE", label: "Airflow" },
  { Icon: SiApachekafka, color: "#231F20", label: "Kafka" },
  { Icon: SiMlflow, color: "#0194E2", label: "MLflow" },
  { Icon: SiOpenai, color: "#101820", label: "OpenAI" },
  { Icon: SiPython, color: "#3776AB", label: "Python" },
  { Icon: SiPostgresql, color: "#4169E1", label: "PostgreSQL" },
  { Icon: SiPrometheus, color: "#E6522C", label: "Prometheus" },
  { Icon: SiGrafana, color: "#F46800", label: "Grafana" },
  { Icon: FaGithub, color: "#181717", label: "GitHub" },
  { Icon: SiGithubactions, color: "#2088FF", label: "GitHub Actions" },
  { Icon: FaNodeJs, color: "#339933", label: "Node.js" },
];

const basePath = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
const assetPath = (path: string) => `${basePath}${path}`;
const appPath = (path: string) => (path === "/" ? `${basePath || ""}/` : `${basePath}${path}`);

function OrbitGraphic() {
  const orbitCount = 3;
  const iconsPerOrbit = Math.ceil(iconConfigs.length / orbitCount);

  return (
    <div className="stack-orbit-crop" aria-hidden="true">
      <div className="stack-orbit-stage">
        <div className="stack-orbit-center">
          <img src={assetPath("/kubotal-logo-mark.png")} alt="" />
        </div>

        {Array.from({ length: orbitCount }, (_, orbitIndex) => {
          const size = `${15 + orbitIndex * 8}rem`;
          const duration = `${18 + orbitIndex * 7}s`;
          const icons = iconConfigs.slice(orbitIndex * iconsPerOrbit, orbitIndex * iconsPerOrbit + iconsPerOrbit);
          const angleStep = (2 * Math.PI) / icons.length;

          return (
            <div
              className="stack-orbit-ring"
              key={orbitIndex}
              style={
                {
                  "--orbit-size": size,
                  "--orbit-duration": duration,
                } as CSSProperties
              }
            >
              {icons.map(({ Icon, color, label }, iconIndex) => {
                const angle = iconIndex * angleStep - Math.PI / 7;
                const x = 50 + 50 * Math.cos(angle);
                const y = 50 + 50 * Math.sin(angle);

                return (
                  <div
                    className="stack-orbit-node"
                    key={label}
                    style={
                      {
                        "--node-x": `${x}%`,
                        "--node-y": `${y}%`,
                        "--brand-color": color,
                      } as CSSProperties
                    }
                  >
                    <span className="stack-orbit-node-inner">
                      <Icon />
                    </span>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function FeatureSection({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <section className={`stack-feature-section ${compact ? "stack-feature-section-compact" : ""} ${className}`}>
      {!compact && (
        <div className="stack-feature-copy">
          <p>Cloud-native stack</p>
          <h2>Build data platforms with the ecosystem your teams already use.</h2>
          <span>
            Kubernetes, GitOps, observability, data tooling and AI workflows connected in one coherent platform approach.
          </span>
          <div className="stack-feature-actions">
            <Button asChild>
              <a href={appPath("/contact/")}>Get started</a>
            </Button>
            <Button asChild variant="outline">
              <a href={appPath("/expertise/")}>Learn more</a>
            </Button>
          </div>
        </div>
      )}

      <OrbitGraphic />
    </section>
  );
}
