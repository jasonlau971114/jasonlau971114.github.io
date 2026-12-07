"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import type { EngineeringProject } from "@/data/engineering-projects";

export function EngineeringProjectCard({ project }: { project: EngineeringProject }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogId = `project-detail-${project.id}`;
  const titleId = `${dialogId}-title`;

  return (
    <article className="engineering-project-card">
      <div className="engineering-project-image">
        <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 820px) calc(100vw - 36px), (max-width: 1236px) calc(50vw - 40px), 578px" />
      </div>
      <div className="engineering-project-body">
        <span className="engineering-project-category">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="engineering-project-tags" aria-label="Technologies">
          {project.tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
        <button className="engineering-project-explore" type="button" aria-label={`Explore Project: ${project.title}`} aria-haspopup="dialog" aria-controls={dialogId} onClick={() => dialogRef.current?.showModal()}>
          Explore Project <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>

      <dialog ref={dialogRef} className="engineering-project-dialog" id={dialogId} aria-labelledby={titleId} onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
        <div className="engineering-project-detail">
          <header className="engineering-project-detail-header">
            <div>
              <span className="engineering-project-category">{project.category}</span>
              <h2 id={titleId}>{project.title}</h2>
            </div>
            <form method="dialog">
              <button className="engineering-project-close" aria-label="Close project details" autoFocus><X size={21} aria-hidden="true" /></button>
            </form>
          </header>
          <div className="engineering-project-detail-section">
            <h3>Project Overview</h3>
            <p>{project.description}</p>
          </div>
          <div className="engineering-project-detail-section">
            <h3>System Architecture</h3>
            <ol className="engineering-project-architecture">
              {project.architecture.map(stage => <li key={stage}>{stage}</li>)}
            </ol>
          </div>
          <div className="engineering-project-detail-columns">
            <div className="engineering-project-detail-section"><h3>Hardware Components</h3><p>{project.hardware}</p></div>
            <div className="engineering-project-detail-section"><h3>Firmware and Software Architecture</h3><p>{project.software}</p></div>
          </div>
          <div className="engineering-project-detail-section"><h3>Key Engineering Challenges</h3><p>{project.challenges}</p></div>
          <div className="engineering-project-detail-section">
            <h3>Technical Capabilities</h3>
            <ul className="engineering-project-capabilities">
              {project.capabilities.map(capability => <li key={capability}><Check size={15} aria-hidden="true" />{capability}</li>)}
            </ul>
          </div>
        </div>
      </dialog>
    </article>
  );
}
