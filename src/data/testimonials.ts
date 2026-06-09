export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar?: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "alanis-p",
    quote:
      "DoDTC's Security Plus course, with instructor Raymond Hughes, offers comprehensive training, including the SQL injection lab, for effective exam prep. The program, supported by mentors like Akyli, goes beyond exams to showcase real-life cybersecurity applications.",
    name: "Alanis P.",
    role: "Civilian Alumni",
    rating: 5,
  },
  {
    id: "celeste",
    quote:
      "Despite initial hesitations, the course exceeded expectations, creating a comfortable learning environment with a knowledgeable and personable instructor, like Ray. His thorough explanations, ample resources, and effective homework preparation ensured a successful outcome, and I confidently passed the test. Highly recommend!",
    name: "Celeste",
    role: "Military Alumni",
    rating: 5,
  },
  {
    id: "john-h",
    quote:
      "As Ops Director at Leidos, I've relied on DoD training for five years. Military personnel should plan their IT career path, utilize funds for certifications, and emphasize career goals in interviews. DoD training's success rate and networking opportunities make them my top choice.",
    name: "John H.",
    role: "Industry Contractor",
    rating: 5,
  },
  {
    id: "marcus-t",
    quote:
      "The instructors bring real-world experience that you can't find in a textbook. I passed my CISSP on the first attempt thanks to the rigorous preparation at DoDTC. The structured approach and practice exams were invaluable.",
    name: "Marcus T.",
    role: "Military Alumni",
    rating: 5,
  },
];
