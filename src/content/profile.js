// Single source for name, contact details, links and resume files.
// The email address is set in the .env file (VITE_CONTACT_EMAIL).

const email = import.meta.env.VITE_CONTACT_EMAIL?.trim();

export const profile = {
  name: "Aditya Jaiswal",
  phone: "+919722404430",
  github: "https://github.com/Aditya-Jaiswal-082",
  linkedin: "https://linkedin.com/in/adityajaiswaldev",
  // The "Download Resume" button follows the Dev/Data switch.
  // Put a developer resume in /public and change the "dev" line to use it.
  resumes: {
    data: "/Aditya_Jaiswal_BI_Data_Analyst_Resume.pdf",
    dev: "/Aditya_Jaiswal_BI_Data_Analyst_Resume.pdf",
  },
};

export const contactLinks = [
  ...(email ? [{ label: "Email", icon: "📧", href: `mailto:${email}` }] : []),
  { label: "LinkedIn", icon: "💼", href: profile.linkedin, external: true },
  { label: "GitHub", icon: "💻", href: profile.github, external: true },
  { label: "Phone", icon: "📱", href: `tel:${profile.phone}` },
];

export const externalProps = { target: "_blank", rel: "noopener noreferrer" };

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
