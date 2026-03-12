import { useState } from 'react'
import './index.css' 
import { CheckCircle2, Clock, FileText, Linkedin, ChevronRight, Send, User, Check } from "lucide-react"

export default function App() {
  const [activeCandidate, setActiveCandidate] = useState('eleanor')
  const [showToast, setShowToast] = useState(false)

  const candidates = {
    eleanor: { 
      name: "Eleanor Vance", 
      role: "Senior Corporate Travel Consultant", 
      summary: "7 years B2B travel experience. Expert in complex Amadeus routing and high-value corporate accounts.",
      status: "Final Stage"
    },
    marcus: { 
      name: "Marcus Thorne", 
      role: "Leisure Sales Executive", 
      summary: "4 years luxury leisure travel experience. Specialist in bespoke multi-center itineraries.",
      status: "Screening"
    }
  }

  const current = candidates[activeCandidate as keyof typeof candidates]

  const handleSubmit = () => {
    setShowToast(true)
    // Hide the notification after 3 seconds
    setTimeout(() => setShowToast(false), 3000)
  }

  return (
    <div className="min-h-screen bg-slate-100 font-sans antialiased text-slate-900 overflow-x-hidden">
      
      {/* SUCCESS TOAST NOTIFICATION */}
      <div className={`fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 transform ${showToast ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
        <div className="bg-[#05979A] text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/20">
          <div className="bg-white/20 p-1 rounded-full">
            <Check className="w-5 h-5" />
          </div>
          <p className="font-bold text-sm tracking-wide">Evaluation sent to DialAFlight Recruitment</p>
        </div>
      </div>

      {/* Brand Header */}
      <header className="bg-[#4A4A4B] text-white p-6 border-b-4 border-[#05979A] shadow-xl flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="bg-white text-[#4A4A4B] px-3 py-1 font-black rounded text-xl">DAF</div>
          <h1 className="text-lg font-bold tracking-[0.1em] uppercase">Command Centre</h1>
        </div>
        <div className="text-[10px] font-bold uppercase text-emerald-400 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Live System
        </div>
      </header>

      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8 p-10">
        {/* Sidebar */}
        <div className="col-span-3 space-y-4">
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">Interview Queue</h3>
          {Object.entries(candidates).map(([id, can]) => (
            <div 
              key={id} 
              onClick={() => setActiveCandidate(id)} 
              className={`p-6 rounded-2xl cursor-pointer transition-all border-2 flex justify-between items-center shadow-sm ${
                activeCandidate === id ? 'border-[#05979A] bg-white scale-[1.02]' : 'border-transparent bg-slate-200/50 opacity-60 hover:opacity-100'
              }`}
            >
              <div>
                <p className="font-bold text-sm">{can.name}</p>
                <p className="text-[10px] font-bold text-[#05979A] uppercase">{can.role}</p>
              </div>
              {activeCandidate === id && <ChevronRight className="w-4 h-4 text-[#05979A]" />}
            </div>
          ))}
        </div>

        {/* Main Panel */}
        <div className="col-span-9 space-y-6">
          <div className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-slate-200">
            <div className="flex justify-between items-center mb-10">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center border-2 border-slate-50">
                  <User className="w-10 h-10 text-slate-300" />
                </div>
                <div>
                  <h2 className="text-4xl font-black tracking-tight">{current.name}</h2>
                  <p className="text-[#05979A] font-bold text-sm uppercase tracking-widest">{current.role}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-3 bg-slate-50 rounded-xl border border-slate-200 hover:bg-white transition"><FileText className="w-5 h-5 text-slate-600" /></button>
                <button className="p-3 bg-slate-50 rounded-xl border border-slate-200 hover:bg-white transition"><Linkedin className="w-5 h-5 text-slate-600" /></button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-10">
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#05979A]" /> AI Summary
                </h4>
                <p className="text-sm leading-relaxed text-slate-600 italic">"{current.summary}"</p>
              </div>
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#05979A]" /> Availability
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {['09:00', '11:30', '14:00', '16:30'].map(t => (
                    <button key={t} className="py-3 border-2 border-slate-100 rounded-xl text-xs font-bold text-slate-400 hover:border-[#05979A] hover:text-[#05979A] transition-all">{t}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#4A4A4B] p-10 rounded-[2.5rem] shadow-2xl relative">
            <h3 className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-4">Interviewer Evaluation</h3>
            <textarea 
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 text-white text-sm focus:ring-2 focus:ring-[#05979A] outline-none min-h-[120px] mb-6 placeholder:text-slate-500"
              placeholder="Enter notes..."
            />
            <button 
              onClick={handleSubmit}
              className="w-full bg-[#05979A] hover:bg-[#047d80] text-white font-black py-5 rounded-2xl uppercase tracking-widest text-xs shadow-lg flex items-center justify-center gap-3 transition-all active:scale-[0.97]"
            >
              <Send className="w-4 h-4" /> Submit to Recruitment
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}