import ocpLogo from "../../assets/ocp-global-summit.png";
import ectcImg from "../../assets/ectc-2026.jpg";
import nvidiaInceptionImg from "../../assets/nvidia-inception.png";
import ofc2026Img from "../../assets/ofc-2026-talk.jpg";
import ofc2027Img from "../../assets/ofc-2027.jpg";
// Shared site content. Edit text here and it updates on every page that uses it.
// Anything in [square brackets] is a placeholder that still needs real information.

export const CONTACT_EMAIL = "manchen@lightxcelerate.com";
export const LINKEDIN_URL = "https://www.linkedin.com/company/lightxcelerate";
export const TAGLINE = "Empowering Next Computing Paradigm";

// Company facts used on About us and Contact.
export const COMPANY = {
  founded: "2024",
  headquarters: "Santa Clara, CA",
  taiwanCity: "Linkou",
  usCity: "Santa Clara",
};
export const LOCATIONS = `${COMPANY.usCity}, USA and ${COMPANY.taiwanCity}, Taiwan`;
// Shown on each job card in Careers.
export const JOB_LOCATION = `${COMPANY.usCity}, USA or ${COMPANY.taiwanCity}, Taiwan`;

export type NavItem = { label: string; to: string; summary?: string };
export type NavGroup = { label: string; to: string; children?: NavItem[] };

// Top navigation. Groups with children get a drop-down menu and a tab row on their pages.
export const NAV: NavGroup[] = [
  {
    label: "Vision",
    to: "/vision",
    children: [
      { label: "Our vision", to: "/vision", summary: "Where AI infrastructure is heading" },
      { label: "The challenge", to: "/vision/challenge", summary: "Why electrical I/O can't keep up" },
      { label: "Our roadmap", to: "/vision/roadmap", summary: "From pluggable to co-packaged" },
    ],
  },
  {
    label: "Technology",
    to: "/technology",
    children: [
      { label: "What we do differently", to: "/technology", summary: "Micro-VCSELs and multicore fiber" },
      { label: "Product", to: "/technology/product", summary: "The optical engine and its formats" },
      { label: "Applications", to: "/technology/applications", summary: "GPU, switch and memory links" },
    ],
  },
  { label: "Careers", to: "/careers" },
  { label: "About us", to: "/about" },
  { label: "News and events", to: "/news" },
  { label: "Contact", to: "/contact" },
];

// Headline specifications of the LightXcelerate optical engine (from the Product Brief, Nov 2026).
export const SPECS = [
  { value: "32–64 Gb/s", label: "Lane rate, NRZ", note: "Multi-rate lanes tuned to host SerDes" },
  { value: "32–1024+", label: "Lanes per engine", note: "From compact chiplet links to switch-class I/O" },
  { value: "< 1.5 pJ/bit", label: "Optical engine energy", note: "Up to 10× lower than today’s pluggable modules*" },
  { value: "5 cm – 50 m", label: "Reach", note: "Package, board, rack and row" },
];

// Standard footnote. Shown once per page wherever spec numbers appear.
export const SPEC_FOOTNOTE =
  "*Compared with a typical 800G-class pluggable module (about 15 pJ/bit, including its DSP). The LightXcelerate figure covers the optical engine only. All specifications are preliminary targets and subject to change.";

// Open roles. Each Apply button opens the application form with the role name filled in.
export const JOBS = [
  {
    title: "SVP, Corporate Development & Strategic Alliances",
    type: "Flexible (full-time or part-time)",
    location: `${COMPANY.usCity}, USA`,
    desc: "Lead executive partnerships with OEMs, hyperscalers and chip companies, from first introductions to strategic agreements.",
  },
  {
    title: "Optoelectronic Device Engineer",
    type: "Full-time",
    location: JOB_LOCATION,
    desc: "Design and characterize high-speed micro-VCSEL arrays, from epitaxial structure to wafer-level testing.",
  },
  {
    title: "Advanced Packaging Engineer",
    type: "Full-time",
    location: JOB_LOCATION,
    desc: "Drive heterogeneous III-V-on-Si bonding and 2.5D/3D integration from prototype to production.",
  },
  {
    title: "Mixed-Signal IC Designer",
    type: "Full-time",
    location: JOB_LOCATION,
    desc: "Design high-speed mixed-signal circuits for ultra-low-power, terabit-scale optical links.",
  },
];

// News and events, newest first.
// `date` can be an exact date ("2026-12-03") or free text ("March 2027").
// `cta` adds a button: give it `topic` to open the contact form with that topic, or `href` for a link.
// `link` makes the headline clickable.
export type NewsItem = {
  date: string;
  kind: "News" | "Event" | "Talk";
  title: string;
  place?: string;
  summary?: string;
  link?: string;
  cta?: { label: string; topic: string; href?: never } | { label: string; href: string; topic?: never };
  /** YouTube video ID (the part after youtu.be/). Shown embedded on the right of the text. */
  youtubeId?: string;
  /** Event logo, shown in the left column under the date (wide screens). */
  /**
   * `fit`: "contain" (default) fits a logo inside the frame with a margin, "cover" fills the frame
   * with a photo, "banner" shows a wide banner edge to edge without cropping its text.
   */
  logo?: { src: string; alt: string; fit?: "contain" | "cover" | "banner" };
};
const OCP_LOGO = { src: ocpLogo, alt: "OCP Global Summit" };
export const NEWS: NewsItem[] = [
  {
    date: "March 9–11, 2027",
    kind: "Event",
    title: "Meet LightXcelerate at OFC 2027",
    place: "Los Angeles, CA · Booth details to come soon",
    summary:
      "See our micro-VCSEL optical engine and talk with the team about OSFP, near-package and co-packaged optical I/O for AI systems.",
    cta: { label: "Book a meeting", topic: "Meeting at OFC 2027" },
    logo: { src: ofc2027Img, alt: "OFC 2027", fit: "cover" },
  },
  {
    date: "October 2026",
    kind: "Talk",
    title: "High Density Optical I/O Using Micro VCSEL Arrays and Multicore Fiber",
    place: "Weipeng Zhang, CTO · OCP Global Summit, San Jose, CA",
    summary:
      "Our CTO walks through the technology behind the LightXcelerate optical engine, from micro-VCSEL arrays to 19-core multicore fiber.",
    youtubeId: "ttLYTdOidpw",
  },  {
    date: "October 2026",
    kind: "Event",
    title: "Live micro-VCSEL demo at the OCP Global Summit",
    place: "San Jose, CA · Innovation Village",
    summary:
      "Manchen Hu walked Optica's Jon Pugh through our demo on real hardware: a chiplet with 57 micro-VCSELs at 32 Gb/s NRZ each, a live eye diagram, and light coupled into our own 19-core multicore fiber, combined into a connectorized ribbon.",
    link: "https://lnkd.in/p/gw8RTuVt", // LinkedIn post by Optica
    logo: OCP_LOGO,
  },
  {
    date: "May 2026",
    kind: "Talk",
    title: "CTO Weipeng Zhang speaks at ECTC 2026",
    place: "IEEE Electronic Components and Technology Conference",
    link: "https://lnkd.in/p/ghZQsdZS", // LinkedIn post
    logo: { src: ectcImg, alt: "ECTC 2026", fit: "cover" },
  },
  {
    date: "May 2026",
    kind: "News",
    title: "LightXcelerate joins the NVIDIA Inception Program",
    summary:
      "Another milestone as we advance our product roadmap, customer validation and ecosystem partnerships in optical I/O for XPUs.",
    link: "https://lnkd.in/p/gtnJkdPj", // LinkedIn post
    logo: { src: nvidiaInceptionImg, alt: "NVIDIA Inception Program" },
  },
  {
    date: "March 2026",
    kind: "Event",
    title: "Live demo and talk at OFC 2026",
    place: "Los Angeles, CA",
    summary:
      "CEO Manchen Hu presented “Multicore-Fiber-Coupled Backside-Emitting Micro-VCSEL/PD Chiplets for OIO,” co-authored with CTO Weipeng Zhang, and the team ran a live demo of our micro-VCSEL optical interconnect.",
    link: "https://lnkd.in/p/gNZJwxwK", // LinkedIn post
    logo: { src: ofc2026Img, alt: "Manchen Hu presenting at OFC 2026", fit: "cover" },
  },
];
