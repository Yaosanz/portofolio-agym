import { profile } from "./portfolio";

const person = {
  firstName: profile.givenName,
  lastName: profile.familyName,
  name: profile.name,
  role: profile.role,
  avatar: profile.image,
  location: profile.location,
  email: profile.email,
  languages: ["Bahasa Indonesia", "English"],
};

const social = [
  { name: "LinkedIn", icon: "linkedin", link: profile.linkedin },
  { name: "Email", icon: "email", link: profile.email },
];

const newsletter = {
  display: false,
  title: <>Subscribe to my newsletter</>,
  description: <>Notes about IT support, network operations, and technology.</>,
  callToAction: "Get occasional updates.",
};

const home = {
  label: "Home",
  title: "Rizki Gymnastiar | IT Support",
  description:
    "Portfolio of Rizki Gymnastiar, IT Support at Bank Rakyat Indonesia with experience in ATM/CRM, EDC, branch IT, network operations, and web applications.",
};

const about = {
  label: "About",
  title: "About Rizki Gymnastiar | IT Support",
  description:
    "Learn about Rizki Gymnastiar, an IT Support professional and Computer Science graduate from Pakuan University.",
  avatar: { display: true },
};

const experience = {
  label: "Experience",
  title: "Experience | Rizki Gymnastiar",
  description:
    "Professional experience in IT support, banking device operations, network installation, and customer survey application development.",
};

const blog = {
  label: "Blog",
  title: "Technical Notes | Rizki Gymnastiar",
  description: "Technical notes by Rizki Gymnastiar.",
};

const work = {
  label: "Work",
  title: "Selected Work | Rizki Gymnastiar",
  description:
    "Selected IT support and web application work by Rizki Gymnastiar.",
};

const gallery = {
  label: "Gallery",
  title: "Gallery | Rizki Gymnastiar",
  description: "A curated photo gallery from Rizki Gymnastiar.",
  images: [
    { src: profile.image, alt: "Portrait of Rizki Gymnastiar", orientation: "vertical" },
  ],
};

export { person, social, newsletter, home, about, experience, blog, work, gallery };
