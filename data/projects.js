/* =====================================================================
   PROJECTS
   ---------------------------------------------------------------------
   Every project on the site comes from this list:
     - the scrolling slider on the Home page   (newest project first)
     - the Projects page                       (in the order of this list)
     - each project's own page:  project.html?id=<id>

   To add a project: copy the TEMPLATE below, paste it at the END of the
   list (just above the closing  ];  line) and fill it in.
   Full walkthrough with pictures of where things appear: HOW-TO-UPDATE.md

   ---------------------------------------------------------------------
   TEMPLATE (copy everything between the dashed lines)
   ---------------------------------------------------------------------
  {
    id: "my-new-project",          // lowercase-with-dashes. Becomes the link: project.html?id=my-new-project
    name: "My New Project Solution",   // heading on the Projects page
    shortName: "My New Project",       // heading on the Home page slider card
    showOnHome: true,              // false = hide it from the Home page slider
    cover: "assets/img/projects/my-new-project/cover.webp",
    teaser: "One short line for the Home page slider card.",
    summary: "Two or three sentences for the Projects page card.",
    title: "My New Project: What the system is",   // big heading on the project's own page
    story: [
      "First paragraph. You can use **bold** and [links](https://example.com).",
      "Second paragraph.",
    ],
    specs: [                       // the row of boxes under the story
      ["System Type", "..."],
      ["Connectivity", "..."],
      ["My Role", "..."],
      ["Timeline", "Prototype to DFM"],
    ],
    gallery: [                     // "Project Visuals": [image, caption]
      ["assets/img/projects/my-new-project/photo-1.webp", "Caption for photo 1."],
      ["assets/img/projects/my-new-project/photo-2.webp", "Caption for photo 2."],
    ],
    links: [],                     // optional buttons, e.g. [["Watch the demo", "https://..."]]
  },
   ---------------------------------------------------------------------
   ===================================================================== */

window.PROJECTS = [

  {
    id: "beehappy",
    name: "BeeHappy IoT Solution",
    shortName: "BeeHappy Solution",
    showOnHome: true,
    cover: "assets/img/projects/beehappy/cover.webp",
    teaser: "Smart bee keeping solution tracking hive weight and environmental metrics.",
    summary: "Merging apiculture with technology, the BeeHappy solution tracks hive weight, temperature, and humidity. This precision agriculture tool helps beekeepers optimize honey production and monitor colony health through automated data collection and analysis.",
    title: "BeeHappy: Smart Beehive Monitoring System",
    story: [
      "BeeHappy is a solar-powered IoT monitoring system designed to provide beekeepers with real-time visibility into hive conditions and productivity. The device continuously measures hive weight, temperature, and humidity, enabling accurate tracking of honey yield, colony activity, and overall hive health. Engineered for remote and off-grid apiary environments, the system integrates a precision load cell measurement system, environmental sensing, and a low-power embedded architecture to ensure long-term, maintenance-free operation. Data is transmitted via GSM using a Quectel cellular module to the Datacake IoT platform, where it is visualized and analyzed for actionable insights.",
      "The firmware is built on a deterministic state machine architecture, optimized for power efficiency and reliability. Intelligent power management, including deep sleep modes and solar MPPT charging, allows the device to operate continuously under constrained energy conditions while maintaining consistent telemetry delivery.",
      "Beyond passive monitoring, BeeHappy provides proactive intelligence through event-based alerts and behavioral insights, enabling timely interventions such as harvest readiness detection and anomaly identification. A single multi-purpose button, implemented using interrupt-driven logic, provides a compact yet powerful user interface for device control, calibration, and diagnostics. The system was designed as a complete edge-to-cloud solution, combining embedded hardware, resilient firmware, and cloud-based analytics to transform traditional beekeeping into a data-driven, precision-managed process.",
    ],
    specs: [
      ["System Type","IoT Beehive Monitor"],
      ["Connectivity","GSM / WiFi (Provisioned)"],
      ["Sensors","Load Cell, T&H"],
      ["Power","Solar + Battery"],
      ["Role","Embedded Systems Engineer"],
    ],
    gallery: [
      ["assets/img/projects/beehappy/device-front.webp","The production-ready Beehappy device Front."],
      ["assets/img/projects/beehappy/device-back.webp","The production-ready Beehappy Back."],
      ["assets/img/projects/beehappy/stacked-devices.webp","6 Pilot Beehappy Devices."],
      ["assets/img/projects/beehappy/beehappy-front.webp","Multilayer PCB layout designed in KiCad (Front view)."],
      ["assets/img/projects/beehappy/beehappy-back.webp","Multilayer PCB layout designed in KiCad (Back view)."],
      ["assets/img/projects/beehappy/devices-laptop.webp","Beehappy Devices Undergoing Testing."],
      ["assets/img/projects/beehappy/devices-laptopx.webp","Beehappy Devices Undergoing Testing."],
      ["assets/img/projects/beehappy/sample.webp","Assembled Hive with the Beehappy device and accessories."],
      ["assets/img/projects/beehappy/demo.webp","Beehappy with HMI Interface during showcasing."],
    ],
    links: [],
  },

  {
    id: "etalking",
    name: "E-talking Stick Solution",
    shortName: "E-talking Stick",
    showOnHome: true,
    cover: "assets/img/projects/etalking/cover.webp",
    teaser: "Bluetooth microphone with automatic timing developed for AI-integrated meetings.",
    summary: "A specialized Bluetooth-enabled microphone system designed for the US market. Integrated with AI meeting tools, this hardware features automatic timing capabilities and high-fidelity audio capture to streamline professional digital communication.",
    title: "eTalking Stick: Smart Meeting Timer & Bluetooth Audio System",
    story: [
      "The eTalking Stick is an embedded smart timing and speaker management device designed to improve structure, fairness, and engagement during meetings and public discussions. Inspired by the traditional Native American talking stick concept, the system combines Bluetooth microphone functionality, intelligent countdown timing, vibration alerts, and an interactive user interface into a single handheld platform. The device enables speakers to connect wirelessly to Bluetooth audio systems while simultaneously managing speaking duration through customizable countdown timers and visual feedback mechanisms. A vibration alert system and high-visibility LED indicators provide intuitive real-time feedback to the speaker without disrupting the meeting flow.",
      "Engineered around a deterministic embedded firmware architecture, the system features a fully menu-driven graphical interface controlled using a multi-action click wheel and power button combination. The firmware handles Bluetooth connectivity, timer management, power control, vibration alerts, and user interactions through structured state-based logic, ensuring predictable and responsive device behavior.",
      "From a hardware perspective, the project involved complete end-to-end embedded product development including PCB design, enclosure integration, power management, battery charging, user interface electronics, and embedded firmware implementation. The device operates from a removable 18650 lithium battery with USB-C charging support and was optimized for portability, long battery life, and reliable wireless audio performance.",
      "Beyond functionality, significant focus was placed on industrial design and user experience. Multiple enclosure iterations and PCB revisions were developed to achieve a compact, ergonomic, and production-ready handheld form factor suitable for professional meeting environments, conferences, and moderated discussions.",
    ],
    specs: [
      ["System Type","Smart Meeting Device"],
      ["Connectivity","Bluetooth"],
      ["Features","Timer / Audio / Alerts"],
      ["Power","18650 Li-Ion Battery"],
      ["Role","Embedded Systems Engineer"],
    ],
    gallery: [
      ["assets/img/projects/etalking/e-talking-stick-main-back.webp","Main embedded control PCB featuring Bluetooth audio, power management, and display interfacing circuitry."],
      ["assets/img/projects/etalking/e-talking-stick-main-front.webp","Front side of the primary PCB integrating embedded processing, battery charging, and system interconnects."],
      ["assets/img/projects/etalking/etalking.webp","Early enclosure and industrial design prototypes used during hardware validation and ergonomic testing."],
      ["assets/img/projects/etalking/e-talking.webp","Final production-ready eTalking Stick devices with integrated display, timer interface, and Bluetooth functionality."],
      ["assets/img/projects/etalking/etalking-aux-top-analogue-back.webp","Auxiliary analogue PCB designed for sensor interfacing, signal routing, and peripheral integration."],
      ["assets/img/projects/etalking/etalking-device.webp","The eTalking Stick deployed in a real meeting environment during live operational testing."],
      ["assets/img/projects/etalking/etalking-live.webp","Live public demonstration and presentation of the eTalking Stick system during a technology showcase event."],
      ["assets/img/projects/etalking/inside-etalking.webp","Internal assembly showing integrated electronics, wiring, battery system, and mechanical packaging."],
      ["assets/img/projects/etalking/inside-etalking-front.webp","Front-side internal view highlighting display integration, interface electronics, and structural assembly."],
    ],
    links: [],
  },

  {
    id: "openhap",
    name: "OpenHAP AQM Project",
    shortName: "OpenHAP AQM",
    showOnHome: true,
    cover: "assets/img/projects/openhap/cover.webp",
    teaser: "Indoor air quality monitoring solution protecting people from hazardous gases.",
    summary: "An indoor air quality monitor (AQM) focused on safety. OpenHAP detects carbon monoxide and other hazardous gases, bridging the gap between firmware and robust hardware to provide a reliable early-warning system for residential and commercial spaces.",
    title: "OpenHAP: Indoor Air Quality Monitoring Solution",
    story: [
      "OpenHAP is a production-grade indoor Air Quality Monitoring (AQM) system engineered for accurate and reliable environmental sensing in real-world household conditions. It continuously measures Carbon Monoxide (CO), Particulate Matter (PM2.5), and ambient Temperature & Humidity, generating high-resolution exposure data for both real-time monitoring and long-term analysis. The system integrates precision analog sensing, a high-signal-integrity multilayer PCB, and an event-driven ESP32 firmware architecture to ensure deterministic operation, measurement accuracy, and robustness in electrically noisy environments.",
      "Designed with resilience in mind, OpenHAP combines Wi-Fi and GSM connectivity with local SD card logging, guaranteeing continuous data availability even in low-infrastructure or offline scenarios. Beyond environmental sensing, the platform enables non-invasive monitoring of human activities that contribute to indoor pollution, providing actionable insights without direct user interaction. The device forms part of a complete edge-to-cloud IoT pipeline, securely streaming telemetry to ThingsBoard for visualization, analytics, and data-driven decision-making.",
      "The OpenHAP system progressed beyond laboratory validation into a real-world, large-scale deployment. Commissioned by [EED Advisory](https://eedadvisory.com/), the device was deployed in **Namibia** as part of a research exercise sanctioned by the **United Nations**, focused on assessing the risks posed by traditional cooking jikos to human health. A total of **25 OpenHAP devices** were installed across multiple rural households to continuously monitor carbon monoxide exposure associated with three-stone jiko cooking practices. The collected data was used to analyze exposure trends and contribute to determining mortality risks linked to prolonged carbon monoxide inhalation in underserved communities.",
      "From an engineering perspective, the project provided end-to-end experience spanning rapid prototyping, hardware and firmware iteration, design for manufacturing (DFM), regulatory certification, and post-deployment technical support. All devices were **certified by KEBS** prior to shipment, ensuring compliance with applicable safety and quality standards. Deployment and operational support were conducted remotely, with engineering coordination carried out from Kenya while the field deployment occurred in Namibia. The system operated reliably throughout the study period, and the project successfully met its intended research objectives, validating both the technical design and the overall system architecture.",
    ],
    specs: [
      ["System Type","AQM Device"],
      ["Connectivity","GSM/ WiFi / BLE"],
      ["Sensors","Wired & BLE"],
      ["My Role","Lead Design Engineer"],
      ["Timeline","Prototype to DFM"],
    ],
    gallery: [
      ["assets/img/projects/openhap/openhap-complete.webp","The production-ready OpenHAP device and its accessories."],
      ["assets/img/projects/openhap/openhap-front.webp","Multilayer PCB layout designed in KiCad (Front view)."],
      ["assets/img/projects/openhap/openhap-back.webp","Multilayer PCB layout designed in KiCad (Back view)."],
      ["assets/img/projects/openhap/openhap-firmware.webp","Event-driven finite state machine architecture implemented using ESP-IDF."],
      ["assets/img/projects/openhap/openhap-thingsboard-dashboard.webp","Cloud-based ThingsBoard dashboard for remote monitoring and analytics."],
      ["assets/img/projects/openhap/openhap-websocket-dashboard.webp","Local WebSocket dashboard providing real-time data visualization."],
      ["assets/img/projects/openhap/openhap-open.webp","Inside the production-ready OpenHAP device."],
      ["assets/img/projects/openhap/openhap-prototype.webp","Openhap Prototype."],
      ["assets/img/projects/openhap/openhap-charging.webp","Openhap Devices Charging."],
    ],
    links: [],
  },

  {
    id: "akuh-hmi",
    name: "Aga Khan HMI Solution",
    shortName: "Aga Khan HMI",
    showOnHome: true,
    cover: "assets/img/projects/akuh-hmi/cover.webp",
    teaser: "Digital solution for monitoring Differential Pressure across hospital operating theatres.",
    summary: "A custom Human-Machine Interface (HMI) designed for clinical excellence. This digital solution monitors Differential Pressure across hospital operating theatres, providing medical staff with instant visual feedback and data logging to maintain sterile, safe environments.",
    title: "Aga Khan HMI Monitoring System",
    story: [
      "The AKUH HMI System is a low-power Human-Machine Interface (HMI) solution developed for the Aga Khan University Hospital Main to provide real-time monitoring of differential pressure conditions across nine operating rooms. The system integrates with the hospital’s existing Aranet LoRaWAN sensor ecosystem, retrieving environmental data from the Aranet cloud platform through secure HTTPS API requests and presenting it locally through an ultra-low-power e-paper display interface. The project was designed to address the lack of dedicated operating room–level visibility within the existing infrastructure by introducing a responsive edge monitoring solution with both local and remote alerting capabilities. The devices continuously evaluate pressure thresholds and trigger audible alarms via an onboard buzzer while simultaneously dispatching automated email notifications to the AKUH Engineering Department using SMTP-based alert delivery.",
      "Built around an event-driven finite state machine architecture, the firmware was optimized for deterministic operation, low-power performance, and long-term deployment reliability. The system incorporates secure TLS-based communications, SNTP time synchronization, onboard voltage monitoring, and intelligent deep-sleep power management, enabling continuous operation for over six months on a single rechargeable lithium-ion battery.",
      "From an engineering perspective, the project involved complete end-to-end embedded systems development including custom PCB design, e-paper display integration, ultra-low-power firmware architecture, secure networking implementation, cloud API integration, alert rule-engine design, manufacturing support, calibration, deployment, and field maintenance. The devices were successfully deployed within active operating room environments at Aga Khan University Hospital, where they now provide medical engineering teams with immediate visibility into critical room pressure conditions. In addition to live monitoring, the devices generate automated weekly diagnostic and voltage reports, improving operational maintenance workflows and enabling proactive system management within a clinical environment.",
    ],
    specs: [
      ["System Type","Hospital HMI System"],
      ["Connectivity","WiFi / HTTPS / SMTP"],
      ["Display","E-Paper UI"],
      ["Power","Ultra-Low Power Li-Ion"],
      ["Role","Embedded Systems Engineer"],
    ],
    gallery: [
      ["assets/img/projects/akuh-hmi/hm-devicei.webp","Production-ready AKUH HMI device displaying real-time operating room pressure data and status indicators."],
      ["assets/img/projects/akuh-hmi/hmi-render.webp","3D enclosure render showing the compact industrial design and final user-facing interface layout."],
      ["assets/img/projects/akuh-hmi/hmi-warn-ui.webp","Alert interface displayed during abnormal pressure conditions requiring immediate engineering attention."],
      ["assets/img/projects/akuh-hmi/hmi-chargers.webp","AKUH HMI devices Chargers."],
      ["assets/img/projects/akuh-hmi/hmi-devices-charging.webp","Simultaneous charging and firmware validation of multiple deployed HMI units."],
      ["assets/img/projects/akuh-hmi/hmi-devices-testing.webp","Functional testing and validation of deployed operating room HMI devices."],
      ["assets/img/projects/akuh-hmi/hmi-dfm.webp","Design-for-Manufacturing (DFM) stage showing assembled PCB batches and display integration."],
      ["assets/img/projects/akuh-hmi/hmi-installation.webp","On-site installation and deployment of the HMI system within Aga Khan University Hospital operating rooms."],
      ["assets/img/projects/akuh-hmi/hmi-maintenance.webp","Maintenance and operational support activities carried out during live deployment."],
      ["assets/img/projects/akuh-hmi/hmi-pcb-back.webp","Back-side multilayer PCB layout optimized for ultra-low-power embedded operation and WiFi connectivity."],
      ["assets/img/projects/akuh-hmi/hmi-pcb-front.webp","Front-side PCB layout integrating ESP32 processing, power management, display interfacing, and alert circuitry."],
      ["assets/img/projects/akuh-hmi/hmi-calibration.webp","Device calibration and configuration process during production preparation and validation."],
    ],
    links: [],
  },

  {
    id: "songa-hub",
    name: "Songa Hub Station Solution",
    shortName: "Songa Hub Station",
    showOnHome: true,
    cover: "assets/img/projects/songa-hub/cover.webp",
    teaser: "Hub controller managing 30 nodes for electric trike battery charging station.",
    summary: "A powerful central gateway for electric vehicle infrastructure. Capable of managing up to 30 nodes via RS-485 and CAN bus communication, this MQTT-based station optimizes battery charging and swapping operations for electric trike fleets in Kisii Smart Community.",
    title: "Electric Trike Battery Charging Hub Station Controller",
    story: [
      "The Songa Hub Station is a production-grade Electric Trike battery swap station controller engineered to coordinate and monitor multiple charging and battery management nodes within a centralized swap station environment. The system operates as the master controller within the station architecture, communicating with distributed slave devices over an industrial RS-485 bus. Each slave node interfaces with a CAN-based charger and an RS-485-enabled Battery Management System (BMS), enabling centralized supervision of battery charging, battery health, charger operation, and power distribution across the entire swap station.",
      "The hub controller was designed around an ESP32-based embedded architecture integrated with a Quectel EG915N-EU cellular module for secure MQTTs communication with the central cloud platform. Through this connection, the hub receives remote commands, performs remote procedure call (RPC) execution, publishes telemetry from all connected nodes, and supports remote provisioning and diagnostics. The firmware architecture follows an RTOS safe-task model with multiple concurrent FreeRTOS tasks pinned across ESP32 cores for deterministic execution, system isolation, watchdog reliability, and efficient handling of communication-intensive workloads.",
      "From an engineering perspective, the project involved complete end-to-end development including embedded hardware design, RS-485 communication architecture, cellular MQTT integration, RTOS task orchestration, PCB design, hand assembly, production testing, node provisioning logic, and real-world swap station deployment. The system was engineered to support scalable station expansion while maintaining reliable telemetry publishing, robust fault handling, and continuous monitoring of charger and battery operations in electrically noisy field environments.",
    ],
    specs: [
      ["System Type","Swap Station Hub Controller"],
      ["Connectivity","MQTTs / RS-485 / CAN"],
      ["Architecture","ESP32 RTOS Multi-Tasking"],
      ["My Role","Lead Embedded Engineer"],
      ["Timeline","Prototype to Deployment"],
    ],
    gallery: [
      ["assets/img/projects/songa-hub/hub-assembled-board.webp","Fully assembled Songa Hub Controller PCB integrating ESP32, Quectel cellular module, RS-485 communication circuitry, power management, and system monitoring peripherals."],
      ["assets/img/projects/songa-hub/hub-assembled-boards.webp","Multiple assembled hub controller boards prepared during the production and validation phase."],
      ["assets/img/projects/songa-hub/hub-board-working.webp","Live functional validation of the hub controller during firmware debugging and hardware testing."],
      ["assets/img/projects/songa-hub/hub-boards-design.webp","PCB layout development and design verification process for the Songa Hub Controller system."],
      ["assets/img/projects/songa-hub/hub-device.webp","Final enclosed Songa Hub Controller device prepared for swap station deployment."],
      ["assets/img/projects/songa-hub/hub-hand-assembly.webp","Manual assembly and integration process during hub controller manufacturing and preparation."],
      ["assets/img/projects/songa-hub/hub-installation-kisii.webp","Installation and commissioning of the Songa battery swap station infrastructure in Kisii."],
      ["assets/img/projects/songa-hub/hub-sys-testing.webp","Large-scale system testing setup used for validating charger communication, node synchronization, and telemetry publishing across multiple slave nodes."],
      ["assets/img/projects/songa-hub/hub-system-dev.webp","Development and debugging environment used during firmware integration and system validation."],
      ["assets/img/projects/songa-hub/hub-system-development.webp","Ongoing swap station system development and hardware integration process during engineering validation."],
      ["assets/img/projects/songa-hub/hub-system-testing.webp","Real-time operational testing of multiple swap station charging nodes under synchronized control."],
      ["assets/img/projects/songa-hub/system-installed-kisii.webp","Fully installed Songa swap station system deployed and operational in Kisii."],
    ],
    links: [],
  },

  {
    id: "songa-jinko",
    name: "Songa Jinko Controller Solution",
    shortName: "Songa Jinko Controller",
    showOnHome: true,
    cover: "assets/img/projects/songa-jinko/cover.webp",
    teaser: "Industrial-grade monitoring controller designed to interface with Solar Inverters.",
    summary: "Songa Jinko Controller is an industrial-grade monitoring controller designed to interface with Three-phase Solar Inverters. It acts as the primary data acquisition and control master, collecting operational and electrical parameters from the inverters, processing them and publishing telemetry and events over MQTT.",
    title: "Songa Jinko Controller: Industrial Solar Telemetry & Monitoring System",
    story: [
      "The Songa Jinko Controller is an industrial-grade telemetry and monitoring controller engineered for reliable communication with DEYE 3-phase Solar Inverters over ModBus RTU (RS-485). The system operates as the primary data acquisition and control master, continuously collecting operational and electrical parameters from connected inverters, processing the information deterministically, and securely publishing telemetry and events to the Songa ThingsBoard IoT platform using GSM MQTT communication through a Quectel cellular module. Designed around the ESP32 platform and ESP-IDF framework, the controller combines industrial communication reliability, deterministic firmware execution, and robust fail-safe recovery mechanisms for remote solar energy monitoring applications.",
      "The firmware architecture is implemented as a deterministic FreeRTOS-based Safe-Thread System with tasks explicitly pinned to ESP32 cores to guarantee predictable execution, watchdog safety, and task isolation. The MQTT communication task is pinned to Core 0 for GSM connectivity, MQTT handling, RPC operations, and device provisioning, while the RS485 ModBus polling and inverter data acquisition task operates independently on Core 1. An additional UART configuration task handles user commands and field configuration operations. The firmware follows a fully non-blocking RTOS-driven architecture with interrupt-based button handling, time-scheduled telemetry publishing, persistent device identity storage using NVS, and automated recovery mechanisms for resilient field operation in harsh industrial environments.",
      "From a systems engineering perspective, the project involved embedded firmware architecture design, industrial communication integration, GSM MQTT telemetry systems, inverter interfacing, hardware prototyping, installation support, and real-world testing using live inverter systems. The controller supports first-boot provisioning, re-provisioning logic, remote RPC handling, watchdog-supervised execution, and real-time audible and visual feedback through LEDs and buzzer indicators. The development process included extensive bench testing, live inverter integration, prototype iteration, and complete deployment validation to ensure stable telemetry acquisition and reliable remote monitoring performance in operational solar installations.",
    ],
    specs: [
      ["System Type","Industrial IoT Controller"],
      ["Connectivity","GSM / RS485 / MQTT"],
      ["Protocol","ModBus RTU"],
      ["Platform","ESP32 + FreeRTOS"],
      ["My Role","Embedded Systems Engineer"],
      ["Application","Solar Telemetry & Monitoring"],
    ],
    gallery: [
      ["assets/img/projects/songa-jinko/jinko-controller.webp","Final Songa Jinko Controller enclosure designed for industrial deployment and remote inverter telemetry applications."],
      ["assets/img/projects/songa-jinko/inverter-setup.webp","Laboratory inverter testing setup used for firmware validation, RS485 communication testing, telemetry acquisition, and MQTT publishing verification."],
      ["assets/img/projects/songa-jinko/3phase-inverters.webp","Three-phase DEYE solar inverter installation used during live telemetry integration and ModBus RTU communication testing with the Jinko Controller."],
      ["assets/img/projects/songa-jinko/jinko-installation.webp","Installation panel at Kisii showing industrial wiring, power distribution, communication interfaces, and integrated control hardware."],
      ["assets/img/projects/songa-jinko/jinko-inverter-test.webp","Inverter integration and communication test assembly used during system debugging, telemetry validation, and ModBus RTU verification."],
      ["assets/img/projects/songa-jinko/jinko-prototype.webp","Early Jinko Controller prototype PCB featuring ESP32-based control hardware, communication circuitry, GSM integration, and power management subsystems."],
      ["assets/img/projects/songa-jinko/jinko-setup-test.webp","Bench testing environment used for firmware debugging, UART command validation, inverter polling tests, and MQTT telemetry verification."],
      ["assets/img/projects/songa-jinko/jinko-setup-testing.webp","Live firmware testing session demonstrating deterministic FreeRTOS task execution, inverter communication, and telemetry publishing workflows."],
      ["assets/img/projects/songa-jinko/jinko-system-dev.webp","Full system development and integration setup showing inverter hardware, battery systems, controller integration, and field deployment testing infrastructure."],
    ],
    links: [],
  },

  {
    id: "rafu-cold-chain",
    name: "Safaricom Cold Chain (Rafu)",
    shortName: "Safaricom Cold Chain",
    showOnHome: true,
    cover: "assets/img/projects/rafu-cold-chain/cover.webp",
    teaser: "Advanced BLE/HTTPS/WiFi IoT solution tailored for remote environmental monitoring.",
    summary: "An advanced industrial IoT solution leveraging BLE, GPRS, and WiFi connectivity. This system provides critical, real-time environmental monitoring for cold chain logistics, ensuring the integrity of temperature-sensitive goods during transit through remote telemetry and automated alerting.",
    title: "RAFU: Cold Chain Environmental Monitoring Solution",
    story: [
      "RAFU is an advanced IoT-based cold chain monitoring solution engineered for reliable environmental monitoring in both connected and remote deployment environments. The system combines Bluetooth Low Energy (BLE) sensing technology with a hybrid GSM and Wi-Fi gateway architecture to provide continuous monitoring of temperature, humidity, device battery status, and geolocation data across distributed sensing points. Designed around an ESP32 embedded platform with Quectel cellular communication, the RAFU device enables resilient telemetry acquisition and cloud synchronization for cold chain applications requiring real-time monitoring and historical environmental analysis.",
      "The system architecture consists of a central RAFU gateway device and up to four BLE temperature and humidity sensors deployed in different physical locations such as refrigerators, offices, cold rooms, or storage facilities. The main gateway periodically scans and acquires sensor telemetry over BLE before securely publishing the data to the cloud platform using GSM or Wi-Fi connectivity. The device integrates GPS functionality for deployment tracking, battery monitoring for power management, and intelligent alert systems using a WS2812 smart LED and PWM buzzer for user feedback, heartbeat indication, charging status, and operational alerts. The firmware was developed using ESP-IDF with a robust event-driven architecture optimized for low-power operation and reliable long-term deployment.",
      "From an engineering and deployment perspective, the RAFU project involved embedded systems firmware development, hardware productization, BLE integration, GSM telemetry systems, cloud dashboard integration, enclosure integration, field deployment workflows, and end-user installation support. The solution supports both USB-C and solar-powered charging configurations through an MPPT charging subsystem operating within a 3.5V to 18V input range. The project progressed from prototype validation to packaged deployment-ready systems with real-time dashboards, automated environmental monitoring, and scalable remote cold chain infrastructure suitable for logistics, healthcare, food storage, and industrial refrigeration applications.",
    ],
    specs: [
      ["System Type","Cold Chain IoT Device"],
      ["Connectivity","GSM / WiFi / BLE"],
      ["Sensors","BLE Temperature & Humidity"],
      ["Power System","Battery / Solar / USB-C"],
      ["Platform","ESP32 + Quectel GSM"],
      ["My Role","Embedded Systems Engineer"],
    ],
    gallery: [
      ["assets/img/projects/rafu-cold-chain/battery-rafu-devices.webp","Battery-powered RAFU cold chain monitoring devices paired with BLE temperature and humidity sensors used for distributed environmental monitoring."],
      ["assets/img/projects/rafu-cold-chain/packaged-rafu-device.webp","Packaged RAFU deployment kit containing the main monitoring device, charging accessories, and installation components prepared for field deployment."],
      ["assets/img/projects/rafu-cold-chain/plugin-rafu.webp","Plug-in powered RAFU monitoring device with USB-C charging interface and integrated hybrid GSM and Wi-Fi telemetry capabilities."],
      ["assets/img/projects/rafu-cold-chain/plugin-rafu-devices.webp","Multiple plug-in RAFU cold chain monitoring systems configured for simultaneous environmental sensing and remote telemetry deployment."],
      ["assets/img/projects/rafu-cold-chain/plugin-rafu-version.webp","Plug-in RAFU hardware variant integrated with BLE temperature and humidity sensors for indoor refrigeration and cold storage monitoring applications."],
      ["assets/img/projects/rafu-cold-chain/rafu-dashboard.webp","Cloud-based RAFU monitoring dashboard displaying real-time telemetry, environmental trends, device statistics, and historical cold chain analytics."],
      ["assets/img/projects/rafu-cold-chain/rafu-devices-colored.webp","RAFU device enclosure variations and BLE sensor nodes used during product iteration, testing, and deployment evaluation."],
      ["assets/img/projects/rafu-cold-chain/solar-rafu.webp","Solar-powered RAFU deployment configuration designed for remote and off-grid cold chain monitoring applications using MPPT charging technology."],
      ["assets/img/projects/rafu-cold-chain/solar-rafu-version.webp","Dual solar-powered RAFU systems demonstrating scalable outdoor deployment capability for continuous environmental telemetry acquisition in remote areas."],
    ],
    links: [],
  },

  {
    id: "hewasense",
    name: "HewaSense Project",
    shortName: "HewaSense Solution",
    showOnHome: true,
    cover: "assets/img/projects/hewasense/cover.webp",
    teaser: "Custom environmental monitoring solution developed for office spaces to safeguard occupants.",
    summary: "A sophisticated environmental monitoring system designed specifically for modern office environments. This IoT-enabled hardware protects occupants from hazardous gaseous compounds by utilizing high-precision sensors and real-time data pipelines to ensure air quality standards are met at all times.",
    title: "HewaSense: Advanced Indoor Air Quality & Safety Monitoring Platform",
    story: [
      "HewaSense is an advanced next-generation Indoor Air Quality Monitoring (AQM) platform developed as a major evolution of the OpenHAP environmental monitoring ecosystem. The system was redesigned from the ground up to provide broader environmental sensing coverage, ultra-low-power operation, and an improved industrial design centered around a low-power Electronic Paper Display (EPD). Designed for homes, offices, laboratories, healthcare environments, and commercial indoor spaces, HewaSense continuously monitors critical air quality and safety parameters to help maintain safe and healthy indoor environments.",
      "Building on the original OpenHAP architecture, HewaSense integrates additional environmental sensing capabilities through the SPEC Sensors 97x-series gas sensors. The platform monitors Ozone (O₃) using the 97x-400 sensor, General Indoor Air Quality (IAQ) using the 97x-800 sensor, and Respiratory Irritants (RESP) using the 97x-900 sensor. These are combined with the original OpenHAP sensing stack consisting of Carbon Monoxide (CO), Particulate Matter (PM2.5), and Temperature & Humidity measurements from both onboard SHT30 sensors and distributed BLE environmental sensors. The result is a complete multi-parameter indoor safety monitoring platform capable of detecting both immediate and long-term environmental risks.",
      "The hardware platform was redesigned around a modular dual-board architecture consisting of a primary processing and connectivity board together with a dedicated sensing and analog acquisition board. The system integrates precision analog signal conditioning, wireless communication interfaces, power management circuitry, and an ultra-low-power EPD interface for persistent display visibility with minimal energy consumption. The EPD technology enables critical environmental data to remain visible even when the system enters low-power states, significantly improving battery efficiency and deployment flexibility.",
      "HewaSense leverages an ESP32-based embedded firmware architecture optimized for deterministic sensing, low-power operation, and resilient edge-to-cloud telemetry. The system supports Wi-Fi, BLE, and GSM-based connectivity for remote monitoring and distributed sensing applications. Environmental telemetry is processed locally and streamed to cloud infrastructure for visualization, analytics, and alerting, while the local EPD interface provides immediate user feedback directly on-device. The project focused heavily on measurement accuracy, signal integrity, environmental reliability, low-power embedded design, and long-term operational stability in real-world deployment conditions.",
    ],
    specs: [
      ["System Type","Indoor Air Safety Monitor"],
      ["Connectivity","WiFi / GSM / BLE"],
      ["Sensors","CO / PM2.5 / O₃ / IAQ / RESP"],
      ["Display","Ultra-Low Power EPD"],
      ["My Role","Lead Hardware & Firmware Engineer"],
    ],
    gallery: [
      ["assets/img/projects/hewasense/hewasense-device.webp","Final assembled HewaSense indoor environmental monitoring device with integrated EPD interface."],
      ["assets/img/projects/hewasense/hewasense-display.webp","Angled enclosure view highlighting the low-power Electronic Paper Display and industrial product design."],
      ["assets/img/projects/hewasense/hewasense-view.webp","Perspective product shot of the completed HewaSense indoor air quality and safety monitoring platform."],
      ["assets/img/projects/hewasense/hewasense-board2-front.webp","Front view of the sensor interface board hosting precision analog front-end circuitry and gas sensing modules."],
      ["assets/img/projects/hewasense/hewasense-board1-back.webp","Rear view of the primary HewaSense embedded processing and connectivity PCB designed in KiCad."],
      ["assets/img/projects/hewasense/hewasense-board1-front.webp","Front view of the main controller board integrating ESP32 wireless processing, power management, and communication circuitry."],
      ["assets/img/projects/hewasense/hewasense-epd.webp","Evaluation and integration of Electronic Paper Display modules during low-power system development."],
      ["assets/img/projects/hewasense/hewasense-render.webp","Industrial design render illustrating the final user interface and environmental telemetry visualization layout."],
      ["assets/img/projects/hewasense/hewasense-board2-back.webp","Rear side of the dedicated environmental sensing and analog signal acquisition board."],
    ],
    links: [],
  },

  // ↑ Paste your next project here, just above this line.
];
