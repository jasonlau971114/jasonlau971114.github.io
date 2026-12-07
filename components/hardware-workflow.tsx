import { CircuitBoard, Code2, Cpu, Gauge, Network, Plug, Radio } from "lucide-react";
import { portfolioImages, skills } from "@/data/site";
import { ImageFigure, SectionHeading } from "@/components/ui";

const workflow = [
  {
    title: "PCB Design & Prototyping",
    description: "Schematic design, PCB layout, component planning, and prototype preparation for real embedded hardware systems.",
    focus: ["Altium Designer", "KiCad", "Schematic capture", "PCB layout", "Hardware prototype bring-up"],
    image: portfolioImages.pcb,
    alt: "Illustrative industrial gateway PCB prototype with components and terminal blocks",
  },
  {
    title: "Embedded Firmware Development",
    description: "Firmware development and bring-up for STM32 and ESP32 devices, including peripheral control, debugging, and communication handling.",
    focus: ["STM32", "ESP32", "Keil", "Arduino IDE", "VS Code + CMake", "PlatformIO", "Board bring-up", "Peripheral control"],
    image: "/images/portfolio/embedded-firmware-bringup.png",
    alt: "STM32 and ESP32 development boards, a firmware debugging laptop, and an oscilloscope probing a prototype PCB",
  },
  {
    title: "System Integration",
    description: "Integration of modules, interfaces, communication layers, and embedded hardware into complete functional systems.",
    focus: ["Industrial control integration", "Sensors", "Communication", "Wiring", "Device connectivity"],
    image: portfolioImages.cabinet,
    alt: "Illustrative industrial control cabinet with wired modules and terminal connections",
  },
  {
    title: "Testing & Development Tools",
    description: "Hands-on validation, measurement, soldering, debugging, and hardware verification using professional development tools.",
    focus: ["Oscilloscope", "Multimeter", "Soldering station", "Bench power supply", "Test equipment", "Debugging tools", "Electronics workbench"],
    image: "/images/portfolio/hardware-development-tools.png",
    alt: "Electronics workbench with prototype boards, an oscilloscope, a soldering station, and a bench power supply",
  },
];

const capabilities = [
  { Icon: CircuitBoard, title: "PCB & Electronics Design", description: skills.electronics.join(" · ") },
  { Icon: Cpu, title: "Embedded Firmware", description: skills.firmware.join(" · ") },
  { Icon: Network, title: "Communication & Connectivity", description: "Wireless links, wired interfaces, and IoT messaging." },
  { Icon: Gauge, title: "Hardware Integration & Testing", description: skills.integration.join(" · ") },
  { Icon: Code2, title: "Software Engineering", description: "Full-stack web applications, Python, API integration, and monitoring dashboards." },
];

const communicationGroups = [
  { Icon: Radio, title: "Wireless Communication", technologies: skills.communication.wireless },
  { Icon: Plug, title: "Wired & Industrial Communication", technologies: skills.communication.wired },
  { Icon: Network, title: "IoT & Application Communication", technologies: skills.communication.application },
];

export function HardwareWorkflow() {
  return (
    <section className="section section-muted full-bleed-section hardware-workflow" id="hardware" aria-label="Hardware Engineering Workflow">
      <div className="container">
        <SectionHeading
          eyebrow="HARDWARE ENGINEERING WORKFLOW"
          title="From PCB design to tested hardware."
          text="I design, prototype, integrate, and validate embedded hardware systems — combining PCB design, firmware bring-up, system integration, and practical engineering tools to turn ideas into working products."
        />
        <ol className="hardware-workflow-stages">
          {workflow.map((stage, index) => (
            <li className="hardware-workflow-stage" key={stage.title}>
              <div className="hardware-stage-copy">
                <span className="hardware-stage-step" aria-hidden="true">0{index + 1}</span>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
                <ul className="hardware-stage-focus" aria-label={`${stage.title} tools and practices`}>
                  {stage.focus.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <ImageFigure src={stage.image} alt={stage.alt} label={null} sizes="(max-width: 820px) calc(100vw - 72px), (max-width: 1236px) 44vw, 480px" />
            </li>
          ))}
        </ol>
        <p className="workflow-image-note">Workflow images are illustrative.</p>
        <div className="hardware-workflow-capabilities">
          {capabilities.map(({ Icon, title, description }) => (
            <article key={title}>
              <Icon size={21} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <section className="connectivity-block" aria-labelledby="connectivity-title">
          <header className="connectivity-heading">
            <Network size={24} aria-hidden="true" />
            <div>
              <h3 id="connectivity-title">Communication &amp; Connectivity</h3>
              <p>Developing connected embedded systems through wireless and wired communication technologies, enabling reliable data exchange between sensors, microcontrollers, gateways, and software platforms.</p>
            </div>
          </header>
          <p className="connectivity-reference">Technology reference</p>
          <div className="connectivity-groups">
            {communicationGroups.map(({ Icon, title, technologies }) => (
              <article className="connectivity-group" key={title}>
                <Icon size={19} aria-hidden="true" />
                <h4>{title}</h4>
                <ul className="hardware-stage-focus">
                  {technologies.map(technology => <li key={technology}>{technology}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
