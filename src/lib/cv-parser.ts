import * as pdfjsLib from 'pdfjs-dist'

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`

export type PipelineStage = 'applied' | 'screened' | 'interview' | 'offer'

export type Candidate = {
  name: string
  role: string
  initials: string
  location: string
  email: string
  availability: string
  matchScore: number
  stage: PipelineStage
  aiSummary: string
  strengths: string[]
  concerns: string[]
  skills: { name: string; level: number }[]
  highlights: string[]
}

interface ExtractedFields {
  name: string | null
  email: string | null
  location: string | null
  skills: string[]
  experienceYears: number | null
  rawText: string
}

export async function extractTextFromFile(file: File): Promise<string> {
  if (file.name.toLowerCase().endsWith('.txt')) {
    return file.text()
  }

  const buffer = await file.arrayBuffer()
  const pdf = await pdfjsLib.getDocument({ data: buffer }).promise
  const pages: string[] = []

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i)
    const content = await page.getTextContent()
    const text = content.items
      .map((item) => ('str' in item ? item.str : ''))
      .join(' ')
    pages.push(text)
  }

  return pages.join('\n')
}

export function extractFields(text: string): ExtractedFields {
  const emailMatch = text.match(/[\w.-]+@[\w.-]+\.\w{2,}/)
  const email = emailMatch ? emailMatch[0] : null

  // Name: look for a line that's 2-4 title-case words near the top
  const lines = text.split(/\n/).map(l => l.trim()).filter(Boolean)
  let name: string | null = null
  for (const line of lines.slice(0, 10)) {
    const cleaned = line.replace(/[^a-zA-Z\s'-]/g, '').trim()
    const words = cleaned.split(/\s+/)
    if (words.length >= 2 && words.length <= 4 && words.every(w => /^[A-Z]/.test(w))) {
      name = cleaned
      break
    }
  }

  // Location: UK city patterns
  const ukCities = ['London', 'Manchester', 'Birmingham', 'Leeds', 'Bristol', 'Edinburgh', 'Glasgow', 'Liverpool', 'Sheffield', 'Newcastle', 'Nottingham', 'Cardiff', 'Belfast', 'Brighton', 'Oxford', 'Cambridge']
  let location: string | null = null
  for (const city of ukCities) {
    if (text.includes(city)) {
      location = `${city}, UK`
      break
    }
  }

  // Experience years
  const yearsMatch = text.match(/(\d{1,2})\+?\s*(?:years?|yrs?)\s*(?:of\s+)?(?:experience|exp)/i)
  const experienceYears = yearsMatch ? parseInt(yearsMatch[1]) : null

  // Skills: look for keywords
  const skillKeywords = [
    'Amadeus', 'Sabre', 'Galileo', 'GDS', 'IATA', 'Corporate Travel',
    'Sales', 'Client Relations', 'Account Management', 'Revenue',
    'Luxury Travel', 'Itineraries', 'Customer Service', 'Negotiation',
    'Business Development', 'CRM', 'Leadership', 'Project Management',
    'Microsoft Office', 'Excel', 'Communication', 'Upselling'
  ]
  const skills = skillKeywords.filter(kw => text.toLowerCase().includes(kw.toLowerCase()))

  return { name, email, location, skills, experienceYears, rawText: text }
}

const rolePool = [
  "Senior Travel Consultant",
  "Business Travel Manager",
  "Corporate Account Executive",
  "Leisure Sales Specialist",
  "Travel Operations Coordinator",
]

const skillPool = [
  { name: "Amadeus GDS", level: 88 },
  { name: "Sabre GDS", level: 82 },
  { name: "Corporate Sales", level: 90 },
  { name: "Client Relations", level: 87 },
  { name: "Revenue Growth", level: 85 },
  { name: "Luxury Itineraries", level: 91 },
  { name: "Account Management", level: 86 },
  { name: "Upselling", level: 83 },
]

const summaryPool = [
  "Experienced travel professional with strong GDS proficiency and a proven track record in corporate account management. Excellent communicator with a consultative sales approach.",
  "Results-driven sales specialist with deep expertise in luxury travel products. Consistently exceeds revenue targets through strategic relationship building.",
  "Versatile travel consultant combining operational excellence with commercial acumen. Known for delivering exceptional client experiences across complex itineraries.",
]

const strengthPool = [
  "Strong GDS platform proficiency",
  "Proven revenue generation track record",
  "Excellent client relationship management",
  "Deep knowledge of luxury travel market",
  "Strong corporate account experience",
  "Effective team leadership skills",
  "Consistent upselling performance",
  "Complex itinerary management",
]

const concernPool = [
  "Verify salary expectations align with band",
  "Explore reasons for leaving current role",
  "Assess adaptability to new GDS platform",
  "Discuss availability for weekend shifts",
  "Confirm right-to-work documentation",
  "Gap in employment — clarify timeline",
]

const locationPool = ["London, UK", "Manchester, UK", "Birmingham, UK", "Leeds, UK", "Bristol, UK"]
const availabilityPool = ["Immediate", "2 weeks notice", "1 month notice", "Immediate"]

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randBetween(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function buildCandidate(fields: ExtractedFields): Candidate {
  const name = fields.name || "New Candidate"
  const parts = name.split(/\s+/)
  const initials = parts.map(p => p[0]).join('').toUpperCase().slice(0, 2)

  // Pick 3 skills — prefer extracted ones mapped to pool, fallback to random
  const matchedSkills = skillPool.filter(s =>
    fields.skills.some(fs => s.name.toLowerCase().includes(fs.toLowerCase()) || fs.toLowerCase().includes(s.name.toLowerCase()))
  )
  const remainingSkills = skillPool.filter(s => !matchedSkills.includes(s))
  const selectedSkills = [
    ...matchedSkills.slice(0, 3),
    ...remainingSkills.sort(() => Math.random() - 0.5).slice(0, Math.max(0, 3 - matchedSkills.length)),
  ].slice(0, 3).map(s => ({ ...s, level: randBetween(78, 96) }))

  const years = fields.experienceYears || randBetween(3, 12)

  return {
    name,
    role: pick(rolePool),
    initials,
    location: fields.location || pick(locationPool),
    email: fields.email || `${parts[0]?.toLowerCase() || 'candidate'}@email.com`,
    availability: pick(availabilityPool),
    matchScore: randBetween(75, 96),
    stage: 'applied' as PipelineStage,
    aiSummary: pick(summaryPool),
    strengths: [strengthPool, strengthPool].flat().sort(() => Math.random() - 0.5).slice(0, 3),
    concerns: [concernPool, concernPool].flat().sort(() => Math.random() - 0.5).slice(0, 2),
    skills: selectedSkills,
    highlights: [
      `${years} years experience`,
      pick(["IATA certified", "GDS certified", "ABTA member", "Top performer"]),
      pick(["Strong communicator", "Revenue driven", "Team leader", "Client focused"]),
    ],
  }
}

export function generateCandidateId(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || `candidate-${Date.now()}`
}
