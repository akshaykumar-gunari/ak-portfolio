import type { Field } from "./site";

export const jobs: {
  company: string;
  place: string;
  span: string;
  kind: "industry" | "research";
  roles: { title: string; dates: string; points: string[] }[];
}[] = [
  {
    company: "HPE Juniper Networks",
    place: "Bangalore",
    span: "2024 to now",
    kind: "industry",
    roles: [
      {
        title: "Software Engineer 3",
        dates: "July 2025 to present",
        points: [
          "Work on SONiC, the open-source network operating system, for QFX-5K data center switches.",
          "Develop Linux kernel drivers for the same switches, covering hardware bring-up, platform debugging and performance tuning.",
        ],
      },
      {
        title: "Software Engineer 2",
        dates: "March 2024 to June 2025",
        points: [
          "Contributed to QFX-5K platform bring-up in the Linux Platform Development team.",
          "Developed platform daemons on Junos EVO and debugged issues across system components.",
        ],
      },
    ],
  },
  {
    company: "AMD",
    place: "Bangalore",
    span: "2021 to 2024",
    kind: "industry",
    roles: [
      {
        title: "System Software Designer 2",
        dates: "May 2023 to March 2024",
        points: [
          "Developed Linux kernel drivers for the DMA and Non-Transparent Bridge (NTB) subsystems on server platforms.",
          "Built performance tools on top of dma-test and ntb_perf to measure transfer efficiency between nodes.",
        ],
      },
      {
        title: "System Software Designer 1",
        dates: "July 2021 to May 2023",
        points: [
          "Enabled human presence detection and ambient light sensors through an ARM Cortex-M4 co-processor.",
          "Integrated the TDK CH201 and Sunny M1 sensors, writing firmware and device drivers for AMD MP2.",
        ],
      },
    ],
  },
  {
    company: "Centre of Excellence in Visual Intelligence",
    place: "KLE Tech, Hubli",
    span: "2021",
    kind: "research",
    roles: [
      {
        title: "Research Intern",
        dates: "March to July 2021",
        points: [
          "Clustered and categorized crowdsourced 2D and 3D data for a DST-funded project on digitally archiving cultural heritage.",
        ],
      },
    ],
  },
  {
    company: "IIT Delhi",
    place: "New Delhi",
    span: "2019",
    kind: "research",
    roles: [
      {
        title: "Project Trainee",
        dates: "June to July 2019",
        points: ["Worked on endoscopic tool tracking within a neuro-engineering research project."],
      },
    ],
  },
];

export const awards = [
  {
    title: "Spotlight Award, AMD",
    date: "December 2021",
    text: "Delivered S2-Idle boot timestamp measurement in the Smart Trace Buffer parser, needed for Google Chromebook platforms.",
  },
  {
    title: "Spotlight Award, AMD",
    date: "December 2022",
    text: "Enabled the TDK CH201 presence sensor, supporting a multi-sensor stack with accelerometer, gyroscope, magnetometer and ambient light.",
  },
  {
    title: "52nd of 1,342 on Kaggle",
    date: "December 2019",
    text: "Categorical Feature Encoding Challenge.",
  },
];

const OLD = "https://akshaykumar-gunari.github.io/Portfolio/my_projects/projects/research_projects";
export const PROGRESSIVE_URL = `${OLD}/project_2/index.html`;
export const TRANSFER_URL = `${OLD}/project_1/index.html`;
export const ABD_PDF =
  "https://openaccess.thecvf.com/content/ICCV2021W/StruCo3D/papers/Katageri_ABD-Net_Attention_Based_Decomposition_Network_for_3D_Point_Cloud_Decomposition_ICCVW_2021_paper.pdf";

/** Author order follows the published record (Crossref). */
export const papers: {
  title: string;
  authors: string[];
  venue: string;
  year: string;
  doi: string;
  extra?: { label: string; href: string };
}[] = [
  {
    title:
      "Progressive Clustering: An Unsupervised Approach Towards Continual Knowledge Acquisition of Incremental Data",
    authors: ["Akshaykumar Gunari", "Shashidhar V. Kudari", "Ramesh Ashok Tabib", "Uma Mudenagudi"],
    venue: "ICPRAI 2022, Paris",
    year: "2022",
    doi: "10.1007/978-3-031-09282-4_30",
    extra: { label: "Project page", href: PROGRESSIVE_URL },
  },
  {
    title: "ABD-Net: Attention Based Decomposition Network for 3D Point Cloud Decomposition",
    authors: [
      "Siddharth Katageri",
      "Shashidhar V. Kudari",
      "Akshaykumar Gunari",
      "Ramesh Ashok Tabib",
      "Uma Mudenagudi",
    ],
    venue: "StruCo3D workshop, ICCV 2021",
    year: "2021",
    doi: "10.1109/ICCVW54120.2021.00232",
    extra: { label: "PDF", href: ABD_PDF },
  },
  {
    title:
      "Augmented Data as an Auxiliary Plug-In Toward Categorization of Crowdsourced Heritage Data",
    authors: [
      "Shashidhar Veerappa Kudari",
      "Akshaykumar Gunari",
      "Adarsh Jamadandi",
      "Ramesh Ashok Tabib",
      "Uma Mudenagudi",
    ],
    venue: "Workshop on Digital Heritage, ICVGIP 2021",
    year: "2021",
    doi: "10.1007/978-981-19-4136-8_4",
  },
  {
    title: "Deep Visual Attention Based Transfer Clustering",
    authors: [
      "Akshaykumar Gunari",
      "Shashidhar Veerappa Kudari",
      "Sukanya Nadagadalli",
      "Keerthi Goudnaik",
      "Ramesh Ashok Tabib",
      "Uma Mudenagudi",
      "Adarsh Jamadandi",
    ],
    venue: "CoCoNet 2020",
    year: "2020",
    doi: "10.1007/978-981-33-6987-0_29",
    extra: { label: "Project page", href: TRANSFER_URL },
  },
];

export const skills: { name: string; icon: string; items: string[] }[] = [
  { name: "Languages", icon: "code", items: ["C", "C++", "Python", "Shell", "Rust"] },
  {
    name: "Linux and kernel",
    icon: "terminal",
    items: ["Device drivers", "Kernel modules", "DMA", "NTB", "Platform bring-up", "Hardware debugging"],
  },
  { name: "Network operating systems", icon: "network", items: ["SONiC", "Junos EVO", "QFX-5K switches"] },
  {
    name: "Embedded and RTOS",
    icon: "cpu",
    items: ["Zephyr RTOS", "ARM Cortex-M4", "Firmware", "Device tree", "I2C", "SPI"],
  },
  {
    name: "AI and computer vision",
    icon: "brain",
    items: ["PyTorch", "TensorFlow", "Deep learning", "3D point clouds", "Unsupervised learning"],
  },
  { name: "Tools", icon: "wrench", items: ["Yocto Project", "Git", "GDB", "ftrace", "QEMU"] },
];

export type Visual = "bridge" | "layers" | "sensor" | "cloud" | "pipeline";
export const projects: {
  title: string;
  field: Field;
  visual: Visual;
  text: string;
  tags: string[];
  meta: string;
  link?: { label: string; href: string };
}[] = [
  {
    title: "NTB and DMA drivers",
    field: "kernel",
    visual: "bridge",
    text: "Linux drivers for the Non-Transparent Bridge, which lets two servers reach each other's memory over PCIe, and for the DMA engines that move the data. I also built kernel modules to measure transfers across multi-node systems.",
    tags: ["Linux kernel", "DMA", "NTB", "PCIe"],
    meta: "AMD, January 2023 to March 2024",
  },
  {
    title: "Zephyr RTOS enablement",
    field: "firmware",
    visual: "layers",
    text: "Ported and enabled Zephyr on an ARM Cortex-M4 co-processor, including its device tree and memory configuration.",
    tags: ["Zephyr", "ARM", "Device tree"],
    meta: "AMD, March to December 2022",
  },
  {
    title: "Presence detection sensors",
    field: "firmware",
    visual: "sensor",
    text: "Enabled human presence sensors on Cortex-M4 platforms, with firmware that integrates each sensor and passes its data to the operating system.",
    tags: ["Firmware", "Sensors", "I2C"],
    meta: "AMD, July 2021 to December 2022",
  },
  {
    title: "ABD-Net",
    field: "vision",
    visual: "cloud",
    text: "A deep learning model that uses attention to break a 3D point cloud into basic geometric shapes. Published at an ICCV 2021 workshop, with a related patent filing.",
    tags: ["Deep learning", "3D vision", "Attention"],
    meta: "CEVI, March to June 2021",
    link: { label: "Read the paper", href: ABD_PDF },
  },
  {
    title: "Adaptive Progressive Clustering",
    field: "vision",
    visual: "pipeline",
    text: "My M.Tech dissertation, which extends Progressive Clustering. It clusters streaming image data, detects concept drift and adds new clusters without re-clustering from scratch. On MNIST and Fashion-MNIST it kept 90 to 97% of batch clustering performance, and it works as a plug-in for k-means, DEC, IDEC, DCEC and DEC-DA.",
    tags: ["Unsupervised", "Continual learning", "Concept drift"],
    meta: "M.Tech dissertation, October 2025 to January 2026",
  },
  {
    title: "Progressive Clustering",
    field: "vision",
    visual: "pipeline",
    text: "An unsupervised framework for datasets that keep growing. It clusters new data as it arrives, even when the mix of classes changes.",
    tags: ["Unsupervised", "Incremental learning"],
    meta: "CEVI, January to July 2021",
    link: { label: "Project page", href: PROGRESSIVE_URL },
  },
];

export const education = [
  {
    degree: "M.Tech, Artificial Intelligence and Machine Learning",
    school: "BITS Pilani",
    dates: "2024 to 2026, dissertation on Adaptive Progressive Clustering",
  },
  {
    degree: "B.E., Computer Science and Engineering",
    school: "KLE Technological University, Hubli",
    dates: "2017 to 2021, GPA 9.02 of 10",
  },
];

export const journals = [
  {
    title: "Handwritten notes",
    icon: "pencil",
    text: "Daily pages on AI, the Linux kernel, programming, DevOps and math.",
    href: "https://github.com/akshaykumar-gunari/exploring-with-ak-notes",
  },
  {
    title: "AKFitnessSpace",
    icon: "activity",
    text: "An offline-ready phone app for logging meals, workouts and vitals to a Google Sheet.",
    href: "https://github.com/akshaykumar-gunari/AKFitnessSpace",
  },
  {
    title: "Daily journal",
    icon: "calendar",
    text: "A small journaling app for thoughts and reflections.",
    href: "https://akshaykumar-gunari.github.io/ak-daily-journal/",
  },
  {
    title: "Weekly journal",
    icon: "notebook",
    text: "A tracker for fitness, activities and study progress.",
    href: "https://akshaykumar-gunari.github.io/AK-Weekly-Journal/",
  },
];

export type MilestoneKind = "work" | "study" | "award" | "research";
export const milestones: { year: string; items: { when: string; what: string; kind: MilestoneKind }[] }[] = [
  {
    year: "2026",
    items: [
      { when: "Aug", what: "Completed the M.Tech in AI and ML at BITS Pilani", kind: "study" },
      { when: "Jan", what: "Submitted the M.Tech dissertation on Adaptive Progressive Clustering", kind: "research" },
    ],
  },
  { year: "2025", items: [{ when: "Jul", what: "Became Software Engineer 3 at HPE Juniper Networks", kind: "work" }] },
  {
    year: "2024",
    items: [
      { when: "May", what: "Started the M.Tech in AI and ML at BITS Pilani", kind: "study" },
      { when: "Mar", what: "Joined Juniper Networks as Software Engineer 2", kind: "work" },
    ],
  },
  {
    year: "2023",
    items: [
      { when: "May", what: "Promoted to System Software Designer 2 at AMD", kind: "work" },
      { when: "Jan", what: "Moved to AMD's Linux platform drivers team", kind: "work" },
    ],
  },
  {
    year: "2022",
    items: [
      { when: "Dec", what: "Second Spotlight Award at AMD", kind: "award" },
      { when: "May", what: "First patent filed from CEVI", kind: "research" },
      { when: "Jan", what: "Progressive Clustering accepted at ICPRAI", kind: "research" },
    ],
  },
  {
    year: "2021",
    items: [
      { when: "Dec", what: "First Spotlight Award at AMD", kind: "award" },
      { when: "Aug", what: "ABD-Net accepted at an ICCV workshop", kind: "research" },
      { when: "Jul", what: "Joined AMD as System Software Designer 1", kind: "work" },
      { when: "Mar", what: "Started the research internship at CEVI", kind: "research" },
    ],
  },
  {
    year: "2020",
    items: [
      { when: "Sep", what: "First two research papers accepted", kind: "research" },
      { when: "Jul", what: "Took the undergraduate research course at CEVI", kind: "study" },
    ],
  },
  {
    year: "2019",
    items: [
      { when: "Dec", what: "Joined CEVI at KLE Tech", kind: "research" },
      { when: "Jun", what: "Interned at IIT Delhi", kind: "research" },
    ],
  },
  {
    year: "2017",
    items: [
      { when: "Aug", what: "Started the B.E. at KLE Technological University", kind: "study" },
      { when: "May", what: "Completed PUC at Chetan PU Science College, Hubli", kind: "study" },
    ],
  },
];
