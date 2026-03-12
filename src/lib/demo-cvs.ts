import type { Candidate } from './cv-parser'

export const demoCandidates: { id: string; filename: string; candidate: Candidate }[] = [
  {
    id: 'sarah-chen',
    filename: 'sarah_chen_cv.pdf',
    candidate: {
      name: "Sarah Chen",
      role: "Corporate Travel Manager",
      initials: "SC",
      location: "London, UK",
      email: "s.chen@email.com",
      availability: "Immediate",
      matchScore: 94,
      stage: 'applied',
      aiSummary: "Highly skilled corporate travel manager with 10 years at Carlson Wagonlit. Expert in Amadeus and Sabre GDS platforms. Managed portfolios exceeding £5M annually.",
      strengths: [
        "Dual GDS certified (Amadeus + Sabre)",
        "Managed £5M+ client portfolios",
        "Strong corporate account retention rate",
      ],
      concerns: [
        "Verify salary expectations align with band",
        "Explore reasons for leaving CWT",
      ],
      skills: [
        { name: "Amadeus GDS", level: 96 },
        { name: "Account Management", level: 91 },
        { name: "Corporate Sales", level: 89 },
      ],
      highlights: ["10 years experience", "CWT alumni", "IATA certified"],
    },
  },
  {
    id: 'james-wright',
    filename: 'james_wright_cv.pdf',
    candidate: {
      name: "James Wright",
      role: "Leisure Sales Specialist",
      initials: "JW",
      location: "Bristol, UK",
      email: "j.wright@email.com",
      availability: "2 weeks notice",
      matchScore: 81,
      stage: 'applied',
      aiSummary: "Creative leisure sales professional with a flair for crafting bespoke holiday packages. Previously at TUI with strong upselling metrics and 98% client satisfaction.",
      strengths: [
        "98% client satisfaction rating",
        "Strong upselling track record",
        "Creative itinerary design skills",
      ],
      concerns: [
        "Limited corporate travel experience",
        "Assess adaptability to Amadeus from Sabre",
      ],
      skills: [
        { name: "Luxury Itineraries", level: 93 },
        { name: "Upselling", level: 88 },
        { name: "Client Relations", level: 84 },
      ],
      highlights: ["5 years experience", "TUI alumni", "Top performer"],
    },
  },
  {
    id: 'priya-sharma',
    filename: 'priya_sharma_cv.pdf',
    candidate: {
      name: "Priya Sharma",
      role: "Travel Operations Coordinator",
      initials: "PS",
      location: "Manchester, UK",
      email: "p.sharma@email.com",
      availability: "1 month notice",
      matchScore: 88,
      stage: 'applied',
      aiSummary: "Detail-oriented operations specialist with Galileo and Amadeus expertise. Streamlined booking workflows at Flight Centre, reducing errors by 40%.",
      strengths: [
        "Reduced booking errors by 40%",
        "Multi-GDS proficiency (Galileo + Amadeus)",
        "Process improvement mindset",
      ],
      concerns: [
        "1 month notice — confirm start date flexibility",
        "Discuss appetite for client-facing vs ops role",
      ],
      skills: [
        { name: "Amadeus GDS", level: 90 },
        { name: "Revenue Growth", level: 86 },
        { name: "Account Management", level: 92 },
      ],
      highlights: ["7 years experience", "Flight Centre alumni", "GDS certified"],
    },
  },
]
