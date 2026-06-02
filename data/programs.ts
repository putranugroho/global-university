export type ProgramCategory =
  | "All Programs"
  | "Undergraduate"
  | "Graduate"
  | "Distance Learning";

export type Program = {
  category: Exclude<ProgramCategory, "All Programs">;
  title: string;
  description: string;
  duration: string;
  price: string;
  features: string[];

  // 🔥 NEW FIELDS
  level: string; // Beginner / Intermediate / Advanced
  mode: string; // Online / Hybrid / On Campus
  bestFor: string; // target user
  careerOutcomes: string[]; // jobs

  image: string;
};

export const programCategories: ProgramCategory[] = [
  "All Programs",
  "Undergraduate",
  "Graduate",
  "Distance Learning"
];

export const programs: Program[] = [
  {
    category: "Distance Learning",
    title: "Bachelor of Computer Science (Distance Learning)",
    description:
      "A comprehensive online program covering software development, algorithms, data structures, and modern computing technologies.",
    duration: "4 years",
    price: "$8,000",
    level: "Beginner",
    mode: "Online",
    bestFor: "Students & working professionals",
    careerOutcomes: ["Software Engineer", "Web Developer", "Data Analyst"],
    features: [
      "100% online with flexible schedules",
      "Industry-recognized certifications",
      "Hands-on projects and internships"
    ],
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80"
  },
  {
    category: "Graduate",
    title: "Master of Business Administration (MBA)",
    description:
      "An advanced MBA program focusing on global business strategy, leadership, and entrepreneurship.",
    duration: "2 years",
    price: "$15,000",
    level: "Advanced",
    mode: "Online",
    bestFor: "Managers & professionals",
    careerOutcomes: ["Business Manager", "Consultant", "Entrepreneur"],
    features: [
      "Accredited international MBA",
      "Live virtual classes",
      "Real-world case studies"
    ],
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    category: "Undergraduate",
    title: "Bachelor of International Relations",
    description:
      "Study global politics, diplomacy, and international cooperation.",
    duration: "4 years",
    price: "$10,000",
    level: "Beginner",
    mode: "Hybrid",
    bestFor: "High school graduates",
    careerOutcomes: ["Diplomat", "Policy Analyst", "NGO Specialist"],
    features: [
      "Study abroad opportunities",
      "Internships at global organizations",
      "Multilingual curriculum"
    ],
    image:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80"
  }
];