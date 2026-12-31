/** Everything the site says about work history lives here. Edit this file to update it. */

export const siteUrl = "https://swarnim-kanwal.github.io/swarnimkanwal";

export const person = {
  name: "Swarnim Kanwal",
  email: "swarnimkanwal@gmail.com",
  linkedin: "https://www.linkedin.com/in/swarnimkanwal/",
  github: "https://github.com/swarnim-kanwal",
};

export const pipeline = [
  {
    title: "Request in",
    text: "Aztute calls an API I built in Mirth Connect.",
  },
  {
    title: "Translate",
    text: "Mirth checks the data and turns it into a standard EDI file.",
  },
  {
    title: "Send",
    text: "The file goes to Waystar over an API or SFTP.",
  },
  {
    title: "Reply back",
    text: "Waystar’s responses are read and saved to Aztute’s database.",
  },
];

export const experience = [
  {
    role: "Integration Developer",
    focus: "Healthcare integration, Aztute and Waystar",
    period: "2024 – Present",
    points: [
      "Own the integration between the Aztute healthcare platform and Waystar, from the first API call to the final database update.",
      "Build the Mirth Connect side that handles claims (837), remittance (835) and eligibility (270/271) transactions.",
      "Set up API and SFTP delivery, and the parsing of acknowledgements that come back.",
    ],
  },
  {
    role: "Web Developer & Designer",
    focus: "Client and internal websites",
    period: "2023 – 2024",
    points: [
      "Built client websites end to end, from Figma mockups to live WordPress sites.",
      "Added sign-in and payments to a client product with Auth0 and Stripe.",
      "Worked with clients directly on requirements, demos and feedback, and visited them in person.",
    ],
  },
];

export const skills = [
  {
    label: "Frontend",
    items:
      "HTML, CSS, JavaScript, React, Next.js, Tailwind CSS, responsive design, accessibility",
  },
  {
    label: "Integration",
    items: "Mirth Connect, REST APIs, SFTP, EDI / HL7, Auth0, Stripe",
  },
  { label: "Design and CMS", items: "Figma, WordPress" },
  { label: "Tools", items: "Git, GitHub Actions, VS Code, Chrome DevTools" },
  { label: "AI-assisted work", items: "Claude, ChatGPT, Cursor, GitHub Copilot" },
  { label: "Also", items: "C++, Python (basics), TypeScript (learning)" },
];

export const certifications = [
  "C++ Programming, Beginner to Advanced",
  "Python Crash Course (Google)",
  "Java Programming",
  "Configuration Management in Cloud",
];
