import { Cable, Cloud, Cpu, Gauge, LayoutDashboard, Network, Radio, ScanLine } from "lucide-react";
import { CapabilityCard, SectionHeading } from "@/components/ui";
import { skills } from "@/data/site";

const embeddedCapabilities = [
  { icon: "cpu", title: "Microcontroller Development", text: "STM32 and ESP32 firmware development, peripheral initialization, device control, and embedded application architecture.", tags: skills.embedded.microcontrollers },
  { icon: "radio", title: "Wireless Communication", text: "Wireless connectivity for embedded and IoT devices, enabling reliable communication between devices, gateways, and applications.", tags: skills.embedded.wireless },
  { icon: "cable", title: "Wired & Industrial Protocols", text: "Communication interfaces and protocols for connecting sensors, controllers, measurement devices, and industrial equipment.", tags: skills.embedded.wired },
  { icon: "gauge", title: "Sensor & Data Acquisition", text: "Sensor integration, signal acquisition, measurement processing, validation, and device-level data handling.", tags: skills.embedded.acquisition },
  { icon: "shield", title: "Firmware Reliability & Diagnostics", text: "Structured firmware architecture, fault handling, watchdogs, device diagnostics, and communication error management.", tags: skills.embedded.reliability },
  { icon: "wrench", title: "Development & Debugging", text: "Firmware development, board bring-up, peripheral testing, debugging, and embedded system validation.", tags: skills.embedded.tools },
] as const;

const architecture = [
  { Icon: Gauge, title: "Sensors & Hardware" },
  { Icon: Cpu, title: "STM32 / ESP32 Firmware" },
  { Icon: Radio, title: "Communication Layer", detail: skills.embedded.architectureCommunication.join(" · ") },
  { Icon: Network, title: "Gateway & Data Processing" },
  { Icon: Cloud, title: "APIs / Cloud / Database" },
  { Icon: LayoutDashboard, title: "Web Dashboard & Mobile Control" },
];

const automationCapabilities = [
  { Icon: Gauge, title: "Measurement & Instrumentation", text: "Sensors, electrical measurement devices, data acquisition, and signal validation." },
  { Icon: Cable, title: "Industrial Connectivity", text: "Wired and wireless communication, device integration, gateways, and data transmission." },
  { Icon: LayoutDashboard, title: "Monitoring & Operator Interfaces", text: "Equipment status, dashboards, measurement visualization, and historical trends." },
  { Icon: ScanLine, title: "Alarms & System Diagnostics", text: "Fault detection concepts, event monitoring, device health, and diagnostic information." },
];

export function ConnectedSystems() {
  return (
    <>
      <section className="section" id="embedded">
        <SectionHeading
          eyebrow="EMBEDDED SYSTEMS"
          title="Engineering the intelligence inside connected devices."
          text="I develop embedded firmware and communication systems that bring electronic hardware to life. From microcontroller programming and sensor acquisition to wireless connectivity, device diagnostics, and software integration."
        />
        <div className="capability-grid capability-grid-three embedded-capabilities">
          {embeddedCapabilities.map(({ icon, title, text, tags }, index) => (
            <CapabilityCard key={title} icon={icon} number={`0${index + 1}`} title={title} text={text} items={tags} />
          ))}
        </div>
      </section>

      <section className="section section-muted full-bleed-section device-platform" aria-label="Device to platform">
        <div className="container">
          <SectionHeading
            eyebrow="DEVICE TO PLATFORM"
            title="From microcontroller to connected application."
            text="Every connected product depends on reliable communication between its hardware, firmware, network, and software. I engineer these layers to work together as one cohesive system."
          />
          <ol className="device-architecture" aria-label="Connected product architecture">
            {architecture.map(({ Icon, title, detail }) => (
              <li key={title}>
                <Icon size={23} aria-hidden="true" />
                <strong>{title}</strong>
                {detail && <small>{detail}</small>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="automation">
        <SectionHeading
          eyebrow="INDUSTRIAL AUTOMATION"
          title="Turning industrial data into operational intelligence."
          text="I work across measurement devices, embedded communication, monitoring software, and industrial interfaces to make equipment data accessible, understandable, and actionable."
        />
        <div className="automation-grid automation-capabilities">
          {automationCapabilities.map(({ Icon, title, text }) => (
            <article key={title}><Icon size={23} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>
    </>
  );
}
