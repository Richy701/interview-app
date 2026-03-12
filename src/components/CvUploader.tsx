import * as React from "react"
import { useState } from "react"
import { 
  UploadCloud, FileText, CheckCircle2, 
  X, Loader2, Sparkles, Zap,
  ArrowRight, FileType, Search, BrainCircuit,
  Fingerprint
} from "lucide-react"
import { Button } from "./ui/button"
import { Card } from "./ui/card"
import { cn } from "../lib/utils"
import { 
  extractTextFromFile, 
  extractFields, 
  buildCandidate, 
  generateCandidateId,
} from "../lib/cv-parser"
import type { Candidate } from "../lib/cv-parser"
import { demoCandidates } from "../lib/demo-cvs"

interface CvUploaderProps {
  onCandidateParsed: (id: string, candidate: Candidate) => void
  onCancel: () => void
}

export default function CvUploader({ onCandidateParsed, onCancel }: CvUploaderProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [dragActive, setDragActive] = useState(false)

  const processFile = async (file: File) => {
    setIsUploading(true)
    try {
      const text = await extractTextFromFile(file)
      const fields = extractFields(text)
      const candidate = buildCandidate(fields)
      const id = generateCandidateId(candidate.name)
      
      // Simulate processing time
      await new Promise(r => setTimeout(r, 1500))
      
      onCandidateParsed(id, candidate)
    } catch (error) {
      console.error("Failed to parse CV:", error)
      alert("Failed to parse CV. Please try again.")
    } finally {
      setIsUploading(false)
    }
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0])
    }
  }

  const handleDemoSelect = (demo: typeof demoCandidates[0]) => {
    setIsUploading(true)
    setTimeout(() => {
      onCandidateParsed(demo.id, demo.candidate)
      setIsUploading(false)
    }, 800)
  }

  return (
    <div className="w-full max-w-5xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 px-2">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-[#05979A] text-white flex items-center justify-center shadow-lg shadow-[#05979A]/20">
              <UploadCloud className="w-5 h-5" />
            </div>
            <h2 className="text-4xl font-black tracking-tighter uppercase italic text-foreground">
              Ingest <span className="text-[#05979A]">Talent</span>
            </h2>
          </div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">
            Automated CV Intelligence & Pipeline Sync
          </p>
        </div>
        <Button 
          variant="ghost" 
          onClick={onCancel}
          className="rounded-2xl h-12 w-12 p-0 text-muted-foreground hover:text-[#05979A] hover:bg-[#05979A]/5 transition-all"
        >
          <X className="w-6 h-6" />
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* LEFT COLUMN: UPLOAD & TECH SPECS */}
        <div className="lg:col-span-7 space-y-8">
          <Card 
            className={cn(
              "relative border-2 border-dashed transition-all duration-500 rounded-[3rem] overflow-hidden group",
              dragActive 
                ? "border-[#05979A] bg-[#05979A]/5 scale-[1.02] shadow-2xl shadow-[#05979A]/10" 
                : "border-border bg-card hover:border-[#05979A]/40 shadow-xl",
              isUploading && "pointer-events-none opacity-80"
            )}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <div className="p-16 flex flex-col items-center text-center space-y-8">
              {isUploading ? (
                <>
                  <div className="relative">
                    <div className="w-24 h-24 rounded-[2.5rem] bg-[#05979A]/10 flex items-center justify-center border border-[#05979A]/20">
                      <Loader2 className="w-12 h-12 text-[#05979A] animate-spin" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-background flex items-center justify-center shadow-lg border border-border">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-black tracking-tighter uppercase italic text-foreground">Analyzing Profile</h3>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Extracting Skills • Experience • Contact</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-24 h-24 rounded-[2.5rem] bg-muted flex items-center justify-center group-hover:scale-110 group-hover:bg-[#05979A]/5 transition-all duration-500">
                    <FileText className="w-12 h-12 text-muted-foreground group-hover:text-[#05979A] transition-colors" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-black tracking-tighter uppercase italic text-foreground">Drop CV Here</h3>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Supports PDF, DOCX, or Plain Text</p>
                  </div>
                  
                  <div className="flex items-center gap-4 w-full max-w-[200px]">
                    <div className="h-px flex-1 bg-border" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">OR</span>
                    <div className="h-px flex-1 bg-border" />
                  </div>
                  
                  <label className="cursor-pointer">
                    <input type="file" className="hidden" accept=".pdf,.txt" onChange={handleChange} />
                    <Button 
                      variant="outline" 
                      className="rounded-[1.25rem] h-14 px-10 font-black uppercase text-xs tracking-widest border-2 border-border hover:border-[#05979A] hover:text-[#05979A] hover:bg-[#05979A]/5 transition-all bg-card shadow-sm"
                    >
                      Browse Files
                    </Button>
                  </label>
                </>
              )}
            </div>
          </Card>

          {/* AI TECH CARDS */}
          <div className="grid grid-cols-2 gap-5">
             <div className="p-6 rounded-[2rem] bg-muted/30 border border-border flex flex-col gap-4 group transition-colors hover:bg-card">
                <div className="w-10 h-10 rounded-xl bg-card flex items-center justify-center text-[#05979A] shadow-sm group-hover:scale-110 transition-transform"><BrainCircuit className="w-5 h-5" /></div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-[#05979A] mb-1">Entity Intelligence</p>
                  <p className="text-[11px] font-bold text-muted-foreground leading-relaxed">Automated extraction of roles, years of service, and technical proficiency.</p>
                </div>
             </div>
             <div className="p-6 rounded-[2rem] bg-muted/30 border border-border flex flex-col gap-4 group transition-colors hover:bg-card">
                <div className="w-10 h-10 rounded-xl bg-card flex items-center justify-center text-[#05979A] shadow-sm group-hover:scale-110 transition-transform"><Fingerprint className="w-5 h-5" /></div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-[#05979A] mb-1">Bias-Free Scoring</p>
                  <p className="text-[11px] font-bold text-muted-foreground leading-relaxed">Profiles are anonymized and scored strictly on skill-to-role compatibility.</p>
                </div>
             </div>
          </div>
        </div>

        {/* RIGHT COLUMN: PRESETS & CONTEXT */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-[#05979A]" />
              Demo Bench
            </h3>
            <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">3 Presets Loaded</span>
          </div>

          <div className="space-y-4">
            {demoCandidates.map((demo) => (
              <button
                key={demo.id}
                onClick={() => handleDemoSelect(demo)}
                disabled={isUploading}
                className="w-full group p-6 rounded-[2.5rem] bg-card border border-border hover:border-[#05979A] hover:shadow-2xl hover:shadow-[#05979A]/10 transition-all duration-300 text-left flex items-center gap-5 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all">
                   <div className="h-8 w-8 rounded-full bg-[#05979A] text-white flex items-center justify-center shadow-lg"><ArrowRight className="w-4 h-4" /></div>
                </div>
                
                <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center shrink-0 group-hover:bg-[#05979A] group-hover:text-white transition-all duration-300 shadow-inner">
                  <FileType className="w-6 h-6 text-muted-foreground group-hover:text-white" />
                </div>
                
                <div className="min-w-0 pr-8">
                  <p className="font-black text-sm lg:text-base uppercase tracking-tight leading-none group-hover:text-[#05979A] transition-colors text-foreground">{demo.candidate.name}</p>
                  <p className="text-[10px] font-black text-[#05979A]/60 uppercase tracking-widest mt-2">{demo.candidate.role}</p>
                  
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {demo.candidate.skills.slice(0, 3).map(s => (
                      <span key={s.name} className="px-2.5 py-1 rounded-lg bg-[#05979A]/5 text-[9px] font-black text-[#05979A] uppercase border border-[#05979A]/10 tracking-tighter">
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
          
        </div>
      </div>
    </div>
  )
}
