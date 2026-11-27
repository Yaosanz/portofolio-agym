"use client";

import { useState } from "react";

import styles from "./EngineeringDomainMap.module.scss";

type Domain = {
  readonly id: string;
  readonly label: string;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly projects: readonly string[];
};

export function EngineeringDomainMap({ domains }: { domains: readonly Domain[] }) {
  const [selectedId, setSelectedId] = useState(domains[0]?.id ?? "");
  const selected = domains.find((domain) => domain.id === selectedId) ?? domains[0];
  const domainTextSummary = domains
    .map((domain) => `${domain.label}: ${domain.technologies.join(", ")}; projects: ${domain.projects.join(", ")}.`)
    .join(" ");

  return (
    <div className={styles.shell}>
      <div className={styles.map} role="group" aria-label="Engineering domains">
        <span className={styles.connector} aria-hidden="true" />
        {domains.map((domain, index) => {
          const selectedDomain = domain.id === selected?.id;
          return (
            <button
              className={styles.node}
              style={{ "--node-index": index } as React.CSSProperties}
              type="button"
              key={domain.id}
              aria-pressed={selectedDomain}
              onClick={() => setSelectedId(domain.id)}
              onPointerEnter={() => setSelectedId(domain.id)}
              onFocus={() => setSelectedId(domain.id)}
            >
              <small>0{index + 1}</small>
              <strong>{domain.label}</strong>
              <span>{domain.description}</span>
            </button>
          );
        })}
      </div>

      {selected && (
        <div className={styles.details} aria-live="polite">
          <p><span>Selected domain</span><strong>{selected.label}</strong></p>
          <div><span>Technologies</span><ul>{selected.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul></div>
          <div><span>Project evidence</span><ul>{selected.projects.map((project) => <li key={project}>{project}</li>)}</ul></div>
        </div>
      )}

      <p className={styles.srOnly}>{domainTextSummary}</p>
      <noscript><p>{domainTextSummary}</p></noscript>
    </div>
  );
}
