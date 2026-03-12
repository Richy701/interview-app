import * as React from "react"
import { useState, useMemo } from 'react'
import { useTheme } from "./main" 
import './index.css' 
import { 
  Sun, Moon, Plus, Check, ArrowRight, Sparkles, 
  Loader2, Trash2, CircleCheck, AlertCircle, Link2,
  Menu, X, CheckCircle2, Clock, Calendar as CalIcon,
  Video, Phone, User, MessageSquare, ChevronLeft, ChevronRight,
  MapPin, Zap, Star
} from "lucide-react"
import { format, isSameDay } from "date-fns"
import confetti from 'canvas-confetti'

// Shadcn UI Components
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

// Uploader Component
import CvUploader from "@/components/CvUploader"

const demoScheduled = [
  { id: 1, name: "Sarah Jenkins", time: "09:00 AM", type: "Video", date: new Date(2026, 2, 12) },
  { id: 2, name: "David Miller", time: "11:30 AM", type: "Phone", date: new Date(2026, 2, 12) },
  { id: 3, name: "Alex Thompson", time: "02:00 PM", type: "Video", date: new Date(2026, 2, 12) },
  { id: 4, name: "Sophie Reed", time: "10:00 AM", type: "Video", date: new Date(2026, 2, 13) },
  { id: 5, name: "Marcus Thorne", time: "09:30 AM", type: "Phone", date: new Date(2026, 2, 11) },
  { id: 6, name: "Jessica Wu", time: "11:00 AM", type: "Video", date: new Date(2026, 2, 16) },
  { id: 7, name: "Robert Vance", time: "01:00 PM", type: "Video", date: new Date(2026, 2, 10) },
  { id: 8, name: "Elena Rossi", time: "03:30 PM", type: "Phone", date: new Date(2026, 2, 17) },
  { id: 9, name: "Liam O'Shea", time: "10:30 AM", type: "Video", date: new Date(2026, 2, 18) },
]

interface Candidate {
  name: string; role: string; initials: string; location: string;
  email: string; availability: string; matchScore: number;
  stage: string; aiSummary: string; strengths: string[];
  concerns: string[]; skills: { name: string; level: number }[];
  highlights: string[];
}

const seedCandidates: Record<string, Candidate> = {
  sarah: {
    name: "Sarah Jenkins", role: "Business Travel Consultant", initials: "SJ",
    location: "London, UK", email: "sarah.j@example.com", availability: "Immediate",
    matchScore: 94, stage: 'interview',
    aiSummary: "Sarah is a top-tier consultant from American Express GBT. Expert in multi-stop corporate itineraries and high-yield account management.",
    strengths: ["Amadeus GDS Master", "98% Customer Satisfaction", "Managed £2m portfolio"],
    concerns: ["Higher than average salary expectation", "Prefers remote-first"],
    skills: [{ name: "Amadeus", level: 98 }, { name: "Corporate", level: 95 }, { name: "Account Mgmt", level: 92 }],
    highlights: ["8 years exp", "Amex GBT Alumni"],
  },
  david: {
    name: "David Miller", role: "Luxury Travel Specialist", initials: "DM",
    location: "Manchester, UK", email: "david.m@example.com", availability: "2 weeks",
    matchScore: 88, stage: 'interview',
    aiSummary: "David specializes in high-end leisure travel with a focus on the Maldives and Caribbean. Strong sales background at Kuoni.",
    strengths: ["Deep product knowledge", "Consistent over-achiever", "Strong referral base"],
    concerns: ["Limited GDS experience", "Notice period at current role"],
    skills: [{ name: "Sales", level: 94 }, { name: "Destinations", level: 92 }, { name: "GDS", level: 65 }],
    highlights: ["5 years exp", "Kuoni Top Seller"],
  },
  alex: {
    name: "Alex Thompson", role: "Senior Operations Manager", initials: "AT",
    location: "Birmingham, UK", email: "alex.t@example.com", availability: "1 month",
    matchScore: 91, stage: 'interview',
    aiSummary: "Operational heavy-weight with experience scaling travel teams. Focused on efficiency and tech integration.",
    strengths: ["Process optimization", "Team leadership", "GDS technical expert"],
    concerns: ["Transitioning from Ops to Sales-heavy role", "1 month notice"],
    skills: [{ name: "Operations", level: 96 }, { name: "Leadership", level: 92 }, { name: "Galileo", level: 90 }],
    highlights: ["12 years exp", "Operations Lead"],
  },
  sophie: {
    name: "Sophie Reed", role: "Leisure Travel Expert", initials: "SR",
    location: "Bristol, UK", email: "sophie.r@example.com", availability: "Immediate",
    matchScore: 85, stage: 'interview',
    aiSummary: "Sophie is a high-energy specialist in European city breaks and Mediterranean cruises. Strong customer retention skills.",
    strengths: ["Expert in cruise booking systems", "Strong cross-selling ability", "Excellent rapport building"],
    concerns: ["Limited experience with long-haul", "Prefers part-time if possible"],
    skills: [{ name: "Cruise", level: 92 }, { name: "Customer Service", level: 95 }, { name: "Sales", level: 84 }],
    highlights: ["4 years exp", "TUI Star Seller"],
  },
  marcus: {
    name: "Marcus Thorne", role: "Corporate Travel Agent", initials: "MT",
    location: "Leeds, UK", email: "marcus.t@example.com", availability: "Immediate",
    matchScore: 82, stage: 'interview',
    aiSummary: "Marcus has a solid foundation in business travel with a focus on SMEs. Looking to transition into a larger corporate environment.",
    strengths: ["Highly organized", "Quick learner of new GDS", "Strong phone manner"],
    concerns: ["Needs more experience with complex multi-stop", "Coming from a smaller firm"],
    skills: [{ name: "SME Travel", level: 88 }, { name: "Sabre", level: 82 }, { name: "Communication", level: 90 }],
    highlights: ["3 years exp", "SME Specialist"],
  },
  jessica: {
    name: "Jessica Wu", role: "Travel operations Lead", initials: "JW",
    location: "London, UK", email: "jessica.w@example.com", availability: "1 month",
    matchScore: 89, stage: 'interview',
    aiSummary: "Jessica is a powerhouse in back-office travel operations, ensuring seamless ticketing and vendor management.",
    strengths: ["Ticketing precision", "Vendor negotiations", "Project management"],
    concerns: ["Prefers back-office over front-end sales", "1 month notice"],
    skills: [{ name: "Operations", level: 94 }, { name: "Ticketing", level: 98 }, { name: "GDS", level: 90 }],
    highlights: ["10 years exp", "Operations Pro"],
  },
  robert: {
    name: "Robert Vance", role: "Senior Sales Manager", initials: "RV",
    location: "London, UK", email: "robert.v@example.com", availability: "Immediate",
    matchScore: 95, stage: 'interview',
    aiSummary: "Robert is a veteran in the high-net-worth travel space. Extensive network of loyal clients and deep luxury market knowledge.",
    strengths: ["HNW Client Management", "High-ticket sales", "Strategic growth"],
    concerns: ["High base salary expectations", "May prefer a boutique environment"],
    skills: [{ name: "Luxury", level: 98 }, { name: "HNW Sales", level: 96 }, { name: "Relationships", level: 95 }],
    highlights: ["15 years exp", "Luxury Veteran"],
  },
  elena: {
    name: "Elena Rossi", role: "International Travel Consultant", initials: "ER",
    location: "Edinburgh, UK", email: "elena.r@example.com", availability: "2 weeks",
    matchScore: 87, stage: 'interview',
    aiSummary: "Elena brings a unique perspective with deep knowledge of European and Italian travel markets. Multi-lingual and highly adaptable.",
    strengths: ["Multi-lingual (Italian/English)", "European market expert", "Customer-centric approach"],
    concerns: ["Needs training on UK-specific corporate tools", " Edinburgh based — check travel frequency"],
    skills: [{ name: "Europe", level: 96 }, { name: "Customer Exp", level: 92 }, { name: "Italian", level: 100 }],
    highlights: ["6 years exp", "European Specialist"],
  },
  liam: {
    name: "Liam O'Shea", role: "Travel Operations Specialist", initials: "LO",
    location: "Dublin, IE", email: "liam.o@example.com", availability: "Immediate",
    matchScore: 83, stage: 'interview',
    aiSummary: "Liam is a detail-oriented operations professional with a focus on quality assurance and client support.",
    strengths: ["Detail oriented", "Strong support background", "Process compliance"],
    concerns: ["Limited sales experience", "Wants to remain in support/ops"],
    skills: [{ name: "Support", level: 90 }, { name: "Compliance", level: 92 }, { name: "Operations", level: 85 }],
    highlights: ["4 years exp", "Support Specialist"],
  }
}

export default function App() {
  const { theme, setTheme } = useTheme()
  const [candidates, setCandidates] = useState<Record<string, Candidate>>(seedCandidates)
  const [activeCandidate, setActiveCandidate] = useState<string | null>('sarah')
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [isSending, setIsSending] = useState(false)
  const [isSent, setIsSent] = useState(false)
  const [notes, setNotes] = useState('')
  const [showUploader, setShowUploader] = useState(false)
  const [showSidebar, setShowSidebar] = useState(false) 
  const [showPrep, setShowPrep] = useState(false) 

  const interviewsToday = useMemo(() => {
    return demoScheduled.filter(i => date && isSameDay(i.date, date))
  }, [date])

  const handleCandidateParsed = (id: string, candidate: any) => {
    setCandidates(prev => ({ ...prev, [id]: candidate }))
    setActiveCandidate(id)
    setShowUploader(false)
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, colors: ['#05979A', '#1A1A1B'] })
  }

  const handleFinalize = () => {
    if (!activeCandidate || !date) return
    setIsSending(true)
    setTimeout(() => {
      setIsSending(false); setIsSent(true);
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#05979A', '#1A1A1B', '#ffffff'] });
    }, 1500)
  }

  const current = activeCandidate ? candidates[activeCandidate] : null

  return (
    <div className="flex h-screen w-full bg-background text-foreground overflow-hidden font-sans relative">
      
      {/* MOBILE OVERLAYS */}
      {(showSidebar || showPrep) && (
        <div className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm animate-in fade-in" onClick={() => {setShowSidebar(false); setShowPrep(false)}} />
      )}

      {/* SIDEBAR: AI INTELLIGENCE */}
      <aside className={cn(
        "fixed lg:static inset-y-0 left-0 z-50 w-[85%] max-w-[420px] lg:w-[420px] bg-white dark:bg-[#0A0A0A] border-r border-slate-200 dark:border-white/5 flex flex-col shrink-0 transition-transform duration-300 ease-in-out shadow-2xl lg:shadow-none",
        showSidebar ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="px-6 lg:px-8 pt-6 pb-5 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/logo.svg" alt="DialAFlight" className="h-6 lg:h-7 dark:hidden" />
              <img src="/logo-white.png" alt="DialAFlight" className="h-6 lg:h-7 hidden dark:block" />
              <div className="h-4 lg:h-5 w-px bg-slate-200 dark:bg-white/10" />
              <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-[0.2em] text-[#05979A]">Recruit</span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="text-slate-400 h-8 w-8">
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
              <Button variant="ghost" size="icon" className="lg:hidden text-slate-400" onClick={() => setShowSidebar(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
        </div>
        <ScrollArea className="flex-1">
          {current ? (
            <div className="p-6 lg:p-8 space-y-8 lg:space-y-10 pb-10 animate-in fade-in duration-500">
              
              {/* Profile Header */}
              <div className="flex items-start gap-4 lg:gap-5">
                <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-2xl bg-[#05979A] text-white font-black text-lg flex items-center justify-center shrink-0 shadow-lg">{current.initials}</div>
                <div className="min-w-0">
                  <h2 className="text-lg lg:text-xl font-black tracking-tight leading-none truncate">{current.name}</h2>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <p className="text-[9px] font-black text-[#05979A] uppercase tracking-widest">{current.role}</p>
                  </div>
                  <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mt-2">
                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1"><MapPin className="w-2.5 h-2.5" /> {current.location}</p>
                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1"><Clock className="w-2.5 h-2.5" /> {current.availability}</p>
                  </div>
                </div>
              </div>
              
              {/* Match Score */}
              <div className="bg-slate-50 dark:bg-white/[0.03] rounded-3xl p-5 border border-slate-100 dark:border-white/5 space-y-3 shadow-inner">
                  <div className="flex items-center justify-between">
                    <p className="text-[9px] font-black uppercase text-[#05979A] tracking-widest flex items-center gap-2"><Sparkles className="w-3 h-3"/> AI Evaluation</p>
                    <span className="text-lg font-black text-[#05979A]">{current.matchScore}%</span>
                  </div>
                  <p className="text-[11px] lg:text-xs font-medium text-slate-500 italic leading-relaxed">"{current.aiSummary}"</p>
              </div>

              {/* Skills */}
              <div className="space-y-4">
                <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2">
                  <Zap className="w-3 h-3 text-[#05979A]" /> Proficiency
                </p>
                <div className="space-y-3 px-1">
                  {current.skills?.map(skill => (
                    <div key={skill.name} className="space-y-1.5">
                      <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-tight">
                        <span className="text-slate-600 dark:text-slate-400">{skill.name}</span>
                        <span className="text-[#05979A]">{skill.level}%</span>
                      </div>
                      <div className="h-1 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-[#05979A] rounded-full transition-all duration-1000 ease-out" style={{ width: `${skill.level}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strengths */}
              <div className="space-y-4">
                <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2">
                  <CircleCheck className="w-3 h-3 text-[#05979A]" /> Key Strengths
                </p>
                <div className="space-y-2">
                  {current.strengths.map(s => (
                    <div key={s} className="text-[10px] font-bold text-slate-700 dark:text-slate-300 bg-[#05979A]/5 p-3 rounded-xl border border-[#05979A]/10 flex gap-2 items-start transition-all hover:bg-[#05979A]/10">
                      <Check className="w-3 h-3 text-[#05979A] shrink-0" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-4">
                <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2">
                  <Star className="w-3 h-3 text-[#05979A]" /> Career Highlights
                </p>
                <div className="flex flex-wrap gap-2">
                  {current.highlights?.map(h => (
                    <span key={h} className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-[8px] font-black uppercase tracking-widest border border-white/10">
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              {/* Concerns */}
              <div className="space-y-4">
                <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2">
                  <AlertCircle className="w-3 h-3 text-[#05979A]" /> Clarify in Interview
                </p>
                <div className="space-y-2">
                  {current.concerns.map(c => (
                    <div key={c} className="text-[10px] font-bold text-slate-700 dark:text-slate-300 bg-[#05979A]/5 p-3 rounded-xl border border-[#05979A]/10 flex gap-2 items-start transition-all hover:bg-[#05979A]/10">
                      <AlertCircle className="w-3 h-3 text-[#05979A] shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-20 p-8">
               <User className="w-10 h-10 mb-4" />
               <p className="text-[9px] font-black uppercase tracking-widest">No Selection</p>
            </div>
          )}
        </ScrollArea>
      </aside>

      {/* MAIN HUB */}
      <main className="flex-1 flex flex-col min-w-0 bg-background overflow-y-auto lg:overflow-hidden">
        
        {/* RESPONSIVE HEADER */}
        <header className="h-20 bg-background/90 border-b border-border flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30 shrink-0">
           <div className="flex items-center gap-4">
             <Button variant="ghost" size="icon" className="lg:hidden text-muted-foreground h-9 w-9" onClick={() => setShowSidebar(true)}>
               <Menu className="w-5 h-5" />
             </Button>
             <div>
               <h1 className="text-[10px] font-black tracking-[0.4em] uppercase italic text-muted-foreground leading-none">Scheduling Hub</h1>
               <p className="lg:hidden text-[8px] font-black text-[#05979A] uppercase tracking-widest mt-1">DAF Pipeline</p>
             </div>
           </div>

           <div className="flex items-center gap-2 overflow-x-auto no-scrollbar max-w-[50%] lg:max-w-none">
             <div className="flex items-center bg-muted p-1 rounded-full shrink-0">
               {Object.keys(candidates).map(id => (
                 <button key={id} onClick={() => {setActiveCandidate(id); setIsSent(false); setShowUploader(false)}} 
                  className={cn(
                    "h-7 lg:h-8 px-3 lg:px-5 rounded-full text-[8px] lg:text-[9px] font-black uppercase tracking-widest transition-all shrink-0", 
                    activeCandidate === id ? "bg-card text-[#05979A] shadow-sm" : "text-muted-foreground"
                  )}>
                   {candidates[id].name.split(' ')[0]} 
                 </button>
               ))}
             </div>
             <Button variant="ghost" size="icon" className="lg:hidden text-muted-foreground h-9 w-9 rounded-full bg-muted" onClick={() => setShowPrep(true)}>
               <MessageSquare className="w-4 h-4" />
             </Button>
             <div className="h-8 w-px bg-border mx-1 hidden lg:block" />
             <Button 
               onClick={() => setShowUploader(true)}
               className="h-9 w-9 lg:h-10 lg:w-10 rounded-full bg-[#05979A] hover:bg-[#05979A]/90 text-white shadow-lg shadow-[#05979A]/20 transition-all active:scale-90 p-0"
             >
               <Plus className="w-5 h-5" />
             </Button>
           </div>
        </header>

        {showUploader ? (
          <div className="flex-1 overflow-y-auto bg-background p-4 lg:p-10">
            <CvUploader 
              onCandidateParsed={handleCandidateParsed} 
              onCancel={() => setShowUploader(false)} 
            />
          </div>
        ) : isSent ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-6 animate-in zoom-in duration-500">
            <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-[2.5rem] bg-[#05979A]/10 border-2 border-[#05979A]/20 flex items-center justify-center"><CheckCircle2 className="w-10 h-10 lg:w-12 lg:h-12 text-[#05979A]" /></div>
            <h2 className="text-3xl lg:text-4xl font-black tracking-tighter uppercase italic text-foreground">Sent</h2>
            <Button onClick={() => setIsSent(false)} variant="outline" className="rounded-2xl h-12 px-8 font-black uppercase text-xs">Back to Hub</Button>
          </div>
        ) : (
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
            
            {/* COLUMN 2: CALENDAR HUB */}
            <div className="flex-1 border-r border-border p-4 lg:p-10 overflow-y-auto bg-muted/30">
              <div className="space-y-8 lg:space-y-10 w-full max-w-2xl mx-auto pb-10">
                  
                  <div className="space-y-6">
                    <div className="flex items-center justify-between px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-[#05979A] animate-pulse" />
                        <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-muted-foreground">Master Availability</h3>
                      </div>
                      <div className="hidden sm:flex items-center gap-4 bg-muted px-4 py-2 rounded-full border border-border">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#05979A]" />
                          <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Scheduled</span>
                        </div>
                      </div>
                    </div>
                    
                    <Card className="p-4 sm:p-8 lg:p-10 rounded-[2.5rem] lg:rounded-[4rem] bg-card border-none shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#05979A] opacity-[0.03] blur-[80px] -mr-32 -mt-32 pointer-events-none group-hover:opacity-[0.07] transition-opacity duration-700" />
                        
                        <Calendar 
                          mode="single" 
                          selected={date} 
                          onSelect={setDate}
                          modifiers={{ 
                            booked: demoScheduled.map(i => i.date)
                          }}
                          className="p-0 !w-full relative"
                          classNames={{
                            months: "!w-full",
                            month: "space-y-6 !w-full",
                            month_caption: "flex justify-center relative items-center h-10 mb-8 w-full px-12",
                            caption_label: "text-xl lg:text-2xl font-black uppercase tracking-[0.4em] text-foreground italic drop-shadow-sm",
                            nav: "absolute inset-x-0 top-0 flex items-center justify-between w-full h-10 px-1 z-20",
                            button_previous: "h-9 w-9 lg:h-10 lg:w-10 bg-primary text-primary-foreground rounded-xl flex items-center justify-center hover:bg-[#05979A] transition-all active:scale-90 shadow-lg",
                            button_next: "h-9 w-9 lg:h-10 lg:w-10 bg-primary text-primary-foreground rounded-xl flex items-center justify-center hover:bg-[#05979A] transition-all active:scale-90 shadow-lg",
                            month_grid: "!w-full border-separate border-spacing-y-1", 
                            weekdays: "flex !w-full justify-between mb-6 px-1",
                            weekday: "text-muted-foreground !flex-1 font-black text-[8px] lg:text-[9px] uppercase text-center tracking-[0.2em] opacity-50",
                            week: "flex !w-full justify-between gap-1",
                            day: "!flex-1 text-center p-0 relative h-10 lg:h-12 flex items-center justify-center", 
                            day_button: "relative h-9 w-9 lg:h-11 lg:w-11 font-black rounded-xl flex items-center justify-center text-sm lg:text-base transition-all cursor-pointer border-none outline-none z-10 hover:bg-[#05979A]/10 hover:scale-105 active:scale-95",
                            selected: "before:absolute before:inset-0 before:bg-[#05979A] before:rounded-xl before:shadow-xl before:shadow-[#05979A]/20 before:scale-110 !text-white z-20",
                            today: "text-[#05979A] font-black after:absolute after:bottom-1.5 after:w-4 after:h-0.5 after:bg-[#05979A] after:rounded-full after:left-1/2 after:-translate-x-1/2",
                            outside: "opacity-5 pointer-events-none",
                            booked: "bg-[#05979A]/5 border border-[#05979A]/10 rounded-xl data-[selected=true]:bg-transparent data-[selected=true]:border-transparent",
                          }}
                          components={{
                            Chevron: ({ className, orientation, ...props }) => {
                              if (orientation === "left") {
                                return <ChevronLeft className={cn("h-5 w-5", className)} {...props} />;
                              }
                              if (orientation === "right") {
                                return <ChevronRight className={cn("h-5 w-5", className)} {...props} />;
                              }
                              return <ChevronLeft className={cn("h-5 w-5", className)} {...props} />;
                            }
                          }}
                        />
                    </Card>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Agenda: {date ? format(date, "MMM do") : "..."}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                        {interviewsToday.length > 0 ? (
                          interviewsToday.map(interview => {
                            const candidateId = Object.keys(candidates).find(k => candidates[k].name === interview.name);
                            return (
                              <button 
                                key={interview.id} 
                                onClick={() => candidateId && setActiveCandidate(candidateId)}
                                className={cn(
                                  "w-full flex items-center justify-between p-4 lg:p-6 bg-card rounded-[2rem] border border-border transition-all text-left shadow-sm group active:scale-[0.98]",
                                  activeCandidate === candidateId 
                                    ? "border-[#05979A] ring-1 ring-[#05979A]/20" 
                                    : "hover:border-[#05979A]/40"
                                )}
                              >
                                  <div className="flex items-center gap-4 lg:gap-5">
                                     <div className={cn(
                                       "w-10 h-10 lg:w-12 lg:h-12 rounded-2xl flex items-center justify-center text-xs lg:text-sm font-black transition-colors",
                                       activeCandidate === candidateId ? "bg-[#05979A] text-white" : "bg-[#05979A]/10 text-[#05979A]"
                                     )}>{interview.name.charAt(0)}</div>
                                     <div className="min-w-0">
                                       <p className="text-xs lg:text-sm font-black uppercase tracking-tight truncate text-foreground">{interview.name}</p>
                                       <p className="text-[9px] text-muted-foreground font-bold uppercase tracking-widest">{interview.type}</p>
                                     </div>
                                  </div>
                                  <div className="flex items-center gap-2 lg:gap-4">
                                    <div className="text-right font-black text-[#05979A] text-[9px] lg:text-xs bg-[#05979A]/5 px-3 lg:px-4 py-1.5 lg:py-2 rounded-full whitespace-nowrap">{interview.time}</div>
                                    <ChevronRight className={cn(
                                      "w-3 h-3 lg:w-4 lg:h-4 text-muted-foreground transition-transform group-hover:translate-x-1",
                                      activeCandidate === candidateId && "text-[#05979A]"
                                    )} />
                                  </div>
                              </button>
                            );
                          })
                        ) : (
                          <div className="col-span-full p-10 border-2 border-dashed border-border rounded-[2rem] text-center opacity-30 text-[9px] font-black uppercase tracking-[0.4em] text-muted-foreground">Agenda Clear</div>
                        )}
                    </div>
                  </div>
              </div>
            </div>

            {/* COLUMN 3: PREP AREA */}
            <div className={cn(
              "fixed lg:static inset-y-0 right-0 z-50 w-[85%] max-w-[460px] lg:w-[460px] bg-background border-l border-border flex flex-col shrink-0 transition-transform duration-300 ease-in-out shadow-2xl lg:shadow-none p-6 lg:p-10 pb-24 lg:pb-10",
              showPrep ? "translate-x-0" : "translate-x-full lg:translate-x-0"
            )}>
               <div className="space-y-6 flex-1 flex flex-col">
                 <div className="flex items-center justify-between">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#05979A]">Prep Workspace</h3>
                    <div className="flex items-center gap-4">
                      <button 
                        onClick={() => setNotes('')}
                        className="text-[8px] font-black uppercase tracking-widest text-muted-foreground hover:text-[#05979A] transition-colors"
                      >
                        Clear
                      </button>
                      <span className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest">{notes.length} / 1000</span>
                      <Button variant="ghost" size="icon" className="lg:hidden text-muted-foreground h-8 w-8" onClick={() => setShowPrep(false)}>
                        <X className="w-5 h-5" />
                      </Button>
                    </div>
                 </div>
                 
                 <div className="flex-1 flex flex-col min-h-0 space-y-6">
                   <div className="relative group flex-1 flex flex-col">
                     <textarea 
                        value={notes} 
                        onChange={e => setNotes(e.target.value.slice(0, 1000))} 
                        placeholder="Draft agenda items..." 
                        className="relative flex-1 w-full p-8 lg:p-10 rounded-[2.5rem] lg:rounded-[3.5rem] bg-card border-2 border-border resize-none text-[13px] font-medium focus:ring-0 focus:border-[#05979A] shadow-xl leading-relaxed placeholder:text-muted-foreground text-foreground transition-all z-10" 
                     />
                   </div>
                   
                   <div className="shrink-0 space-y-4">
                      <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground ml-2">Smart Prompts</p>
                      <div className="flex flex-wrap gap-2">
                         {[
                           { label: "Intro", text: "• Walk through your background." },
                           { label: "Why Us?", text: "• Why do you want to work at DialAFlight?" },
                           { label: "Skills", text: "• Discuss your main industry skills." },
                           { label: "Next Steps", text: "• Notice period and start date." },
                         ].map(prompt => (
                           <button 
                             key={prompt.label}
                             onClick={(e) => {
                               e.preventDefault();
                               setNotes(prev => prev + (prev ? "\n" : "") + prompt.text);
                             }}
                             className="px-4 py-2 rounded-full bg-card border border-border text-[9px] font-black uppercase tracking-widest text-muted-foreground hover:text-[#05979A] hover:border-[#05979A]/30 transition-all active:scale-95 shadow-sm relative z-20 cursor-pointer"
                           >
                             + {prompt.label}
                           </button>
                         ))}
                      </div>
                   </div>
                 </div>
               </div>

               <div className="mt-8 bg-[#05979A] text-white p-6 lg:p-8 rounded-[2.5rem] lg:rounded-[3rem] space-y-6 shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-10 blur-[60px] -mr-20 -mt-20 pointer-events-none group-hover:opacity-20 transition-opacity duration-700" />
                  
                  <div className="flex items-center gap-4 lg:gap-5 relative z-10">
                     <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-2xl bg-white/20 flex items-center justify-center border border-white/20 shadow-inner group-hover:scale-110 transition-transform duration-500"><Link2 className="w-5 h-5 lg:w-6 lg:h-6 text-white" /></div>
                     <div className="min-w-0">
                        <p className="text-[8px] font-black uppercase tracking-[0.5em] text-white/70 mb-1">Action Hub</p>
                        <h4 className="text-xs lg:text-sm font-black uppercase tracking-tight italic truncate pr-2 text-white">
                          {current?.name.split(' ')[0] || "Select"} / {date ? format(date, "MMM do") : "..."}
                        </h4>
                     </div>
                  </div>
                  
                  <Button 
                    disabled={!current || !date || isSending} 
                    onClick={handleFinalize} 
                    className="w-full h-12 lg:h-14 bg-white hover:bg-slate-100 text-[#05979A] rounded-[1.25rem] lg:rounded-[1.5rem] font-black uppercase text-[10px] lg:text-xs tracking-[0.2em] transition-all shadow-lg active:scale-95 py-0 border-none outline-none"
                  >
                     {isSending ? (
                       <div className="flex items-center gap-3"><Loader2 className="w-4 h-4 animate-spin text-[#05979A]" /> Finalizing...</div>
                     ) : (
                       <div className="flex items-center gap-3 group-hover:gap-5 transition-all">Dispatch Invite <ArrowRight className="w-4 h-4" /></div>
                     )}
                  </Button>
               </div>
            </div>

          </div>
        )}
      </main>
    </div>
  )
}