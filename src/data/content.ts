import type { Field } from "./site";

export const fields: { field: Field; text: string }[] = [
  {
    field: "kernel",
    text: "Linux drivers and SONiC for QFX-5K switches at HPE Juniper Networks. Before that, DMA and NTB drivers for AMD servers.",
  },
  {
    field: "firmware",
    text: "Zephyr RTOS and sensor firmware on an ARM Cortex-M4 co-processor, from device tree to data reaching the OS.",
  },
  {
    field: "vision",
    text: "Four papers and a patent filing on clustering, attention and 3D point clouds, plus an M.Tech in AI and ML from BITS Pilani.",
  },
];

export const jobs: {
  company: string;
  place: string;
  span: string;
  roles: { title: string; dates: string; points: string[] }[];
}[] = [
  {
    company: "HPE Juniper Networks",
    place: "Bangalore",
    span: "2024 to now",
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

export const skills: [string, string[]][] = [
  ["Languages", ["C", "C++", "Python", "Shell", "Rust"]],
  ["Kernel", ["Device drivers", "Kernel modules", "DMA", "NTB", "Platform bring-up"]],
  ["Network OS", ["SONiC", "Junos EVO"]],
  ["Embedded", ["Zephyr RTOS", "ARM Cortex-M4", "Device tree", "I2C", "SPI"]],
  ["Tools", ["Yocto Project", "Git", "GDB", "ftrace", "QEMU"]],
  ["AI and vision", ["PyTorch", "TensorFlow", "3D point clouds", "Unsupervised learning"]],
];

export const education = [
  {
    degree: "M.Tech, Artificial Intelligence and Machine Learning",
    school: "BITS Pilani",
    dates: "2024 to 2026",
  },
  {
    degree: "B.E., Computer Science and Engineering",
    school: "KLE Technological University, Hubli",
    dates: "2017 to 2021, GPA 9.02 of 10",
  },
];

export const writing = [
  {
    title: "Handwritten notes",
    text: "Daily pages on AI, the Linux kernel, programming, DevOps and math.",
    href: "https://github.com/akshaykumar-gunari/exploring-with-ak-notes",
  },
  {
    title: "AKFitnessSpace",
    text: "An offline-ready phone app for logging meals, workouts and vitals to a Google Sheet.",
    href: "https://github.com/akshaykumar-gunari/AKFitnessSpace",
  },
  {
    title: "Daily journal",
    text: "A small journaling app for thoughts and reflections.",
    href: "https://akshaykumar-gunari.github.io/ak-daily-journal/",
  },
  {
    title: "Weekly journal",
    text: "A tracker for fitness, activities and study progress.",
    href: "https://akshaykumar-gunari.github.io/AK-Weekly-Journal/",
  },
];

export const timeline: { year: string; items: { when: string; what: string; field?: Field }[] }[] = [
  {
    year: "2025",
    items: [{ when: "July", what: "Became Software Engineer 3 at HPE Juniper Networks", field: "kernel" }],
  },
  {
    year: "2024",
    items: [
      { when: "May", what: "Started the M.Tech in AI and ML at BITS Pilani", field: "vision" },
      { when: "March", what: "Joined Juniper Networks as Software Engineer 2", field: "kernel" },
    ],
  },
  {
    year: "2023",
    items: [
      { when: "May", what: "Promoted to System Software Designer 2 at AMD", field: "kernel" },
      { when: "January", what: "Moved to AMD's Linux platform drivers team", field: "kernel" },
    ],
  },
  {
    year: "2022",
    items: [
      { when: "December", what: "Second Spotlight Award at AMD", field: "firmware" },
      { when: "May", what: "First patent filed from CEVI, on 3D point cloud decomposition", field: "vision" },
      { when: "January", what: "Progressive Clustering accepted at ICPRAI", field: "vision" },
    ],
  },
  {
    year: "2021",
    items: [
      { when: "December", what: "First Spotlight Award at AMD", field: "firmware" },
      { when: "August", what: "ABD-Net accepted at the ICCV StruCo3D workshop", field: "vision" },
      { when: "July", what: "Joined AMD as System Software Designer 1", field: "firmware" },
      { when: "March", what: "Started the research internship at CEVI", field: "vision" },
    ],
  },
  {
    year: "2020",
    items: [
      { when: "September", what: "First two research papers accepted", field: "vision" },
      { when: "July", what: "Took the undergraduate research course at CEVI", field: "vision" },
    ],
  },
  {
    year: "2019",
    items: [
      { when: "December", what: "Joined CEVI at KLE Tech", field: "vision" },
      { when: "June", what: "Interned at IIT Delhi", field: "vision" },
    ],
  },
  { year: "2017", items: [{ when: "August", what: "Started the B.E. at KLE Technological University" }] },
];
