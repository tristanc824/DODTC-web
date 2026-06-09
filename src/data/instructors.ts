export interface Instructor {
  id: string;
  name: string;
  title: string;
  bio: string;
  distinction: string;
  photo: string;
  quote?: string;
}

export const instructors: Instructor[] = [
  {
    id: "pierre-colombel",
    name: "Pierre Colombel",
    title: "CEO and Founder, DoD Training Center (DoDTC)",
    bio: "Pierre, CEO and Founder of DoD Training Center (DoDTC), leads IT and Cyber Security training programs that foster rapid development for military, government contractors, and civilians. He has trained key figures in Technology, Leadership, and Cyber Security across various sectors. Pierre excels in certification training, mentorship, and project management, focusing on information security, Windows technology, IT system security, and technical project management.",
    distinction:
      "Pierre's approach to IT and cybersecurity training is marked by confidence, consistency, and professionalism. His hands-on methods have earned the trust of corporations, individuals, and military officials. DoDTC's innovative teaching and practice exams help students excel in certifications and careers, providing the skills and confidence for success.",
    photo: "/images/instructors/pierre-colombel.jpg",
    quote: "You Can Sleep When You're Certified",
  },
  {
    id: "raymond-hughes",
    name: "Raymond Hughes",
    title: "Lead Instructor — San Diego Campus",
    bio: "Raymond Hughes, ITC - USN (ret), a Los Angeles native, served over 20 years in the Navy, excelling as an Information Systems Technician, Network Systems Administrator, and Integrated Shipboard Network System (ISNS) Administrator. He earned multiple warfare qualifications, including Air, Surface, and Information Warfare, as well as the Master Training Specialist designation. A highly decorated leader and instructor, he trained hundreds of Sailors and received numerous awards, including the Navy and Marine Corps Commendation Medal and seven Navy Achievement Medals. In 2019, he co-founded the San Diego office of DoD Training Center, where he has trained over 672 students in IT and Cybersecurity.",
    distinction:
      "Raymond's instructional approach blends hands-on learning with real-world experience to create an engaging and effective training environment. As a Certified Technical Trainer, he reinforces key concepts by drawing from real-world scenarios from his military career, helping students connect theory to practice. He breaks down complex information into digestible segments using familiar terminology, ensuring accessibility for all learners.",
    photo: "/images/instructors/raymond-hughes.jpg",
  },
];
