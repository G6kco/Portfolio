// Edit this file to personalize the site. Everything here flows through
// to the Nav, Hero, Footer, and Contact page automatically.
import resumeUrl from "./Veerendra_C.pdf";

export const profile = {
  name: "G6KCO",
  title: "Security Engineer",
  focus: "Penetration Testing · Network Security · Security Engineer",
  pitch:
    "I break systems to understand how they fail, identify security gaps, and build them back stronger. I focus on penetration testing, network security, and security engineering.",
  about:
    "I'm a third-year cybersecurity student focused on penetration testing, network security, and security engineering. I enjoy projects that force me to think like an attacker and an engineer at the same time — understanding how systems can fail, identifying security gaps, and building them properly. Outside coursework, I work on independent security projects to explore problems beyond what a classroom assignment allows.",
  email: "g6kco@proton.me",
  github: "https://github.com/G6kco",
  linkedin: "https://www.linkedin.com/in/veerendra-c-645640334/",
  resumeUrl,
  skills: {
    "Offensive Security": ["Network Pentesting", "Web App Pentesting", "Nmap", "Burp Suite"],
    "Network & Infrastructure Security": ["Firewall Configuration", "Network Segmentation","DNS security",],
    "Security Engineering": ["Argon2","HKDF", "TOTP", "Applied Cryptography","OAuth 2.0","Secrets Management"],
    "DevSecOps & Cloud": ["Docker","Docker Compose", "GitHub Actions", "AWS", "Nginx"],
  },
  highlights: [
    // { label: "CTF Ranking", value: "Top 10%", detail: "PicoCTF 2025" },
    { label: "Certification", value: "PT1 - THM", detail: "In progress" },
    { label: "Hands-On", value: "Security Lab", detail: "Network & infrastructure lab" },
    { label: "Github", value: "Active", detail: "Independent security projects" },
  ],
  // Shown as a degree-style card alongside certifications. Add entries as you have them:
  // { name: "B.S. Cybersecurity", issuer: "Your University", detail: "Information Assurance Focus" }
  education: [],
  // status: "completed" | "in-progress" | "planned"
  // issuer / detail (optional): shown as the smaller caption lines on the card
  // badge (optional): path/URL to the official logo, e.g. "/images/oscp-badge.png"
  //   — omit it and a simple status icon is used instead
  certifications: [
    { name: "Jr Penetration Tester (PT1)", issuer: "TryHackMe", status: "in-progress" },
    { name: "CCNA", issuer: "Cisco", status: "planned" },
  ],
};
