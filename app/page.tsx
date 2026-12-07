import Image from "next/image";
import { RobotEyes } from "@/components/robot-eyes";
import { SolderingEffect } from "@/components/soldering-effect";
import { HeroInstruments } from "@/components/hero-instruments";
import { PcbActivity } from "@/components/pcb-activity";
import { HeroVisualMotion } from "@/components/hero-visual-motion";
import { RobotProcessor } from "@/components/robot-processor";
import { HardwareWorkflow } from "@/components/hardware-workflow";
import { IndustrialMonitoring } from "@/components/industrial-monitoring";
import { ConnectedSystems } from "@/components/connected-systems";
import { InstagramContactRow, InstagramLink } from "@/components/instagram-link";
import { EngineeringProjectCard } from "@/components/engineering-project-card";
import { engineeringProjects } from "@/data/engineering-projects";
import {
  ArrowDown,
  ArrowUpRight,
  CircuitBoard,
  Code2,
  Cpu,
  Gauge,
  Github,
  Mail,
  MapPin,
  Monitor,
  Network,
  RadioTower,
  Send,
  Workflow,
} from "lucide-react";
import { site, portfolioImages, skills } from "@/data/site";
import {
  CapabilityCard,
  Eyebrow,
  ImageFigure,
  SectionHeading,
} from "@/components/ui";

const caseStudyStages = [
  { n: "01", title: "Field measurement", text: "Electrical measurement devices and sensors provide the values used by the power-management workflow.", icon: Gauge },
  { n: "02", title: "Device communication", text: "A local acquisition and communication layer gathers readings and makes them available to control-room software.", icon: RadioTower },
  { n: "03", title: "Control-room monitoring", text: "Operators use room-specific interfaces to observe equipment, measurements, events and system status.", icon: Monitor },
  { n: "04", title: "Management visibility", text: "Web pages present higher-level information for management and technical stakeholders.", icon: Workflow },
];

export default function HomePage() {
  return (
    <>
      <section id="top" className="home-hero">
        <div className="container">
          <div className="home-hero-grid">
            <div>
              <Eyebrow>HARDWARE ENGINEERING · EMBEDDED SYSTEMS · SOFTWARE DEVELOPMENT</Eyebrow>
              <h1 className="hero-headline">
                <span className="hero-headline-line">Engineering beyond boundaries.</span>{" "}
                <span className="hero-headline-line">Building from the <em>ground up.</em></span>{" "}
                <span className="hero-headline-line hero-headline-highlight">Hardware. Firmware. Software. <span>One engineer.</span></span>
              </h1>
              <p className="hero-lede">I design PCBs, develop embedded firmware, integrate connected devices, and build the software that makes their data useful.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore My Engineering Work <ArrowDown size={16} aria-hidden="true" /></a>
                <a className="button button-quiet" href="#contact">Let&apos;s Build Something <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
              <ul className="hero-proof" aria-label="Engineering capabilities">
                <li><span className="proof-icon"><CircuitBoard size={16} aria-hidden="true" /></span>Electronics &amp; PCB Design</li>
                <li><span className="proof-icon"><Cpu size={16} aria-hidden="true" /></span>Embedded &amp; Firmware Engineering</li>
                <li><span className="proof-icon"><Code2 size={16} aria-hidden="true" /></span>Software &amp; System Architecture</li>
              </ul>
            </div>
            <HeroVisualMotion>
              <div className="hero-image-main">
                <Image src="/images/portfolio/robot-hero.png" fill alt="Robot soldering a circuit board at an electronics workbench, surrounded by PCB design, firmware, software, and system integration displays" priority sizes="(max-width: 820px) calc(100vw - 48px), (max-width: 1442px) calc(56vw - 78px), 714px" />
                <HeroInstruments />
                <RobotEyes />
                <RobotProcessor />
                <PcbActivity />
                <SolderingEffect />
              </div>
            </HeroVisualMotion>
          </div>
        </div>
      </section>

      <div className="container">
        <section className="intro-strip" id="approach">
          <span className="intro-label">A SYSTEMS APPROACH</span>
          <p className="intro-statement">I define the interfaces between hardware, firmware, and software early, then use <strong>bench measurements and device diagnostics</strong> to find problems before they reach the application.</p>
        </section>

        <section className="section" id="projects">
          <SectionHeading
            eyebrow="SELECTED ENGINEERING WORK"
            title="Projects built across the stack."
            text="Industrial measurement hardware, power analytics, battery management, and connected products. Project images are concept illustrations."
            link={{ label: "Explore the hardware development workflow", href: "#hardware" }}
          />
          <div className="project-grid">
            {engineeringProjects.map(project => <EngineeringProjectCard key={project.id} project={project} />)}
          </div>
        </section>

        <HardwareWorkflow />

        <ConnectedSystems />

        <IndustrialMonitoring />

        <section className="section" id="software">
          <SectionHeading
            eyebrow="SOFTWARE ENGINEERING"
            title="Turning device data into useful applications."
            text="I develop web applications and backend services that collect, validate, and present data from connected devices."
          />
          <div className="capability-grid capability-grid-three">
            <CapabilityCard icon="code" number="01" title="Full-stack web applications" text="Build React interfaces backed by Node.js, Express, and MongoDB." items={skills.software.web} />
            <CapabilityCard icon="gauge" number="02" title="Monitoring dashboards" text="Present live readings, historical trends, equipment status, and alarms in operator interfaces." items={skills.software.monitoring} />
            <CapabilityCard icon="cable" number="03" title="Backend services & data integration" text="Use APIs and Python data processing to connect device telemetry with the applications that consume it." items={skills.software.integration} />
          </div>
        </section>

        <section className="section section-muted full-bleed-section" id="enerpilot">
          <div className="container">
            <div className="case-intro-grid">
              <div><Eyebrow>FLAGSHIP CASE STUDY · RECONSTRUCTED</Eyebrow><h2>EnerPilot Power Management System</h2></div>
              <div><p>A factory-focused power-management system combining electrical measurement devices, multi-control-room monitoring software and web-based management visibility.</p></div>
            </div>
            <div className="architecture-flow">
              <div className="arch-node"><Gauge /><strong>FIELD DEVICES</strong><small>Sensors · Power meters</small></div><div className="arch-connector" />
              <div className="arch-node"><Cpu /><strong>ACQUISITION</strong><small>Device data · Gateway</small></div><div className="arch-connector" />
              <div className="arch-node"><Monitor /><strong>CONTROL ROOMS</strong><small>Monitoring · Alarms</small></div><div className="arch-connector" />
              <div className="arch-node"><Workflow /><strong>WEB PAGES</strong><small>Management visibility</small></div>
            </div>
            <div className="workstream-grid">
              {caseStudyStages.map(({ n, title, text, icon: Icon }) => (
                <article className="workstream-card" key={n}><div className="workstream-top"><span>{n}</span><Icon size={21} /></div><h3>{title}</h3><p>{text}</p></article>
              ))}
            </div>
            <div className="case-gallery">
              <ImageFigure src={portfolioImages.fieldPanel} alt="Illustrative factory electrical panel concept" caption="Field panel concept" />
              <ImageFigure src={portfolioImages.controlRoom} alt="Illustrative industrial control-room software concept" caption="Control-room UI concept" />
              <ImageFigure src={portfolioImages.executive} alt="Illustrative executive dashboard concept" caption="Executive dashboard concept" />
            </div>
          </div>
        </section>

        <section className="section about-content" id="about">
          <div><Eyebrow>ABOUT THE ENGINEER</Eyebrow><h2>{site.name}</h2><p className="about-role">{site.role}</p><p className="about-location">{site.location}</p></div>
          <div className="about-prose">
            <p>I work across electronics, embedded systems, industrial automation, and full-stack software. I can take a connected product from the schematic and first board bring-up through device communication, system integration, and application development.</p>
            <p>When a system fails, I trace the problem across the signal, firmware, network, and application to find where the behavior diverges from the design.</p>
            <InstagramLink />
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-copy"><Eyebrow>CONTACT</Eyebrow><h2>Let&apos;s discuss what you&apos;re building.</h2><p>Have a hardware, embedded or software challenge? Send a short description and we can explore the right approach.</p></div>
          <div className="contact-card">
            <a href={`mailto:${site.email}`} className="contact-row"><span className="contact-icon"><Mail /></span><span><small>EMAIL</small><strong>{site.email}</strong></span><ArrowUpRight /></a>
            <InstagramContactRow />
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="contact-row"><span className="contact-icon"><Github aria-hidden="true" /></span><span><small>GITHUB</small><strong>Code &amp; engineering work</strong></span><ArrowUpRight aria-hidden="true" /></a>
            <div className="contact-row contact-location"><span className="contact-icon"><MapPin /></span><span><small>LOCATION</small><strong>{site.location}</strong></span></div>
            <a href={`mailto:${site.email}?subject=Engineering%20project%20inquiry`} className="button button-primary contact-button">Send an inquiry <Send size={16} aria-hidden="true" /></a>
          </div>
        </section>
      </div>
    </>
  );
}
