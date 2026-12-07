export const site = {
  name: "Jason Lau",
  role: "Hardware & Software Engineer | Embedded Systems & IoT Developer",
  title: "Jason Lau | Hardware, Embedded Systems & Software Engineer",
  description:
    "Jason Lau is a multidisciplinary engineer specializing in PCB design, embedded firmware, STM32, ESP32, IoT connectivity, industrial automation, and full-stack software development.",
  email: "jason.lau971114@gmail.com",
  location: "Iqaluit, Nunavut, Canada",
  github: "https://github.com/jasonlau971114",
  instagram: { handle: "@jason894960", url: "https://www.instagram.com/jason894960/" },
};

export const navigation = [
  { label: "Projects", href: "/#projects" },
  { label: "Hardware", href: "/#hardware" },
  { label: "Embedded", href: "/#embedded" },
  { label: "Automation", href: "/#automation" },
  { label: "Software", href: "/#software" },
  { label: "About", href: "/#about" },
];

export const skills = {
  electronics: ["Altium Designer", "KiCad", "Schematic design", "Component selection", "PCB layout"],
  firmware: ["STM32", "ESP32", "Keil", "Arduino IDE", "PlatformIO", "CMake"],
  integration: ["Sensors", "Measurement devices", "Debugging", "Oscilloscopes", "Prototyping"],
  software: {
    web: ["MERN stack", "React", "Node.js", "Express", "MongoDB"],
    monitoring: ["Web dashboards", "Live telemetry"],
    integration: ["Python", "REST APIs", "Data validation"],
  },
  // Keep these public-facing tags limited to skills you can demonstrate.
  embedded: {
    microcontrollers: ["STM32", "ESP32", "C/C++", "Embedded C"],
    wireless: ["Wi-Fi", "LoRa", "LoRaWAN", "Bluetooth / BLE", "ESP-NOW"],
    wired: ["UART", "I²C", "SPI", "CAN", "RS-485", "Ethernet"],
    acquisition: ["Sensors", "ADC", "Signal Processing", "Data Acquisition"],
    reliability: ["Watchdogs", "Error Handling", "Diagnostics", "State Management"],
    tools: ["Keil", "PlatformIO", "Arduino IDE", "VS Code", "CMake"],
    architectureCommunication: ["Wi-Fi", "LoRa", "BLE", "RS-485"],
  },
  communication: {
    wireless: ["Wi-Fi", "LoRa / LoRaWAN", "Bluetooth / BLE", "ESP-NOW"],
    wired: ["UART", "I²C", "SPI", "CAN", "RS-485", "Ethernet"],
    application: ["MQTT", "HTTP / REST APIs", "WebSocket"],
  },
  monitoringCommunication: {
    wireless: ["Wi-Fi", "LoRa / LoRaWAN", "Bluetooth / BLE"],
    wired: ["UART", "I²C", "SPI", "RS-485", "CAN", "Ethernet"],
    application: ["MQTT", "HTTP / REST APIs", "WebSocket"],
  },
};

export const portfolioImages = {
  cabinet: "/images/portfolio/enerpilot-control-cabinet-ai-illustration.png",
  pcb: "/images/portfolio/enerpilot-gateway-pcb-ai-illustration.png",
  controlRoom: "/images/portfolio/enerpilot-control-room-ai-illustration.png",
  executive: "/images/portfolio/enerpilot-executive-dashboard-ai-illustration.png",
  fieldPanel: "/images/portfolio/enerpilot-factory-panel-ai-illustration.png",
};
