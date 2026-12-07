import Image from "next/image";
import { Database, Gauge, LayoutDashboard, Network } from "lucide-react";
import { SectionHeading } from "@/components/ui";
import { portfolioImages, skills } from "@/data/site";

const visuals = [
  {
    image: portfolioImages.controlRoom,
    alt: "Concept of an industrial control room with operator dashboards and electrical measurements",
    title: "Monitoring & Analytics",
    caption: "Data acquisition, processing, visualization, historical analysis, and operator dashboards.",
  },
  {
    image: portfolioImages.fieldPanel,
    alt: "Concept of an electrical field panel with metering, controllers, and wired interfaces",
    title: "Connected Field Devices",
    caption: "Sensors, electrical meters, embedded controllers, gateways, and communication interfaces.",
  },
];

const workflow = [
  { Icon: Gauge, title: "Measurement", description: "Sensors, current/voltage measurement devices, and field instruments." },
  { Icon: Network, title: "Communication", description: "Embedded gateways and wireless/wired communication." },
  { Icon: Database, title: "Data Processing", description: "Data reception, validation, storage, and analysis." },
  { Icon: LayoutDashboard, title: "Monitoring", description: "Dashboards, historical trends, equipment status, and alerts." },
];

const communication = [
  { label: "Wireless", technologies: skills.monitoringCommunication.wireless },
  { label: "Wired", technologies: skills.monitoringCommunication.wired },
  { label: "Application communication", technologies: skills.monitoringCommunication.application },
];

export function IndustrialMonitoring() {
  return (
    <section className="section section-muted full-bleed-section industrial-monitoring" aria-label="Industrial Monitoring, Automation, and Connectivity">
      <div className="container">
        <SectionHeading
          eyebrow="INDUSTRIAL MONITORING · AUTOMATION · CONNECTIVITY"
          title="From field measurements to intelligent monitoring."
          text="I develop connected monitoring systems that collect data from sensors and measurement devices, transmit information through embedded communication layers, and transform raw measurements into useful operational insights."
        />

        <div className="monitoring-visuals">
          {visuals.map(visual => (
            <figure key={visual.title}>
              <div className="monitoring-image">
                <Image src={visual.image} alt={visual.alt} fill sizes="(max-width: 820px) calc(100vw - 36px), (max-width: 1236px) calc(50vw - 40px), 578px" />
              </div>
              <figcaption>
                <div className="monitoring-caption-heading">
                  <h3>{visual.title}</h3>
                  <span>Concept visualization</span>
                </div>
                <p>{visual.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="monitoring-system">
          <h3>How the system works</h3>
          <ol className="monitoring-flow" aria-label="Industrial monitoring workflow">
            {workflow.map(({ Icon, title, description }) => (
              <li key={title}>
                <Icon size={22} aria-hidden="true" />
                <h4>{title}</h4>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>

        <dl className="monitoring-technologies" aria-label="Communication technologies">
          {communication.map(({ label, technologies }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{technologies.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
