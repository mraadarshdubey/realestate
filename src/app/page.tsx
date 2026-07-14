'use client'

import React, { useState, useEffect, useRef } from 'react'
import {
  Phone,
  Calendar,
  TrendingUp,
  Bot,
  Sparkles,
  Clock,
  Shield,
  Play,
  Square,
  MessageSquare,
  Check,
  ArrowRight,
  DollarSign,
  Users,
  CheckCircle,
  Home,
  Menu,
  X,
  Volume2
} from 'lucide-react'

// Mock data for the AI Voice Simulator
const OBJECTIVES = {
  rental: {
    title: 'Property Rental',
    dialogue: [
      { sender: 'agent', text: 'Hello! Thank you for calling PropCall Real Estate. Are you looking to rent or buy a property today?' },
      { sender: 'user', text: 'Hi! I’m looking for a 2-bedroom rental apartment in the downtown area.' },
      { sender: 'agent', text: 'Excellent choice. We have three premium 2-bedroom listings downtown right now, ranging from $1,800 to $2,400. Do you have a target move-in date?' },
      { sender: 'user', text: 'Yes, I am planning to move in by the 1st of next month.' },
      { sender: 'agent', text: 'Perfect. All three units are ready for move-in by then. Would you like to schedule a viewing tour this Thursday afternoon?' },
      { sender: 'user', text: 'Yes, Thursday around 3 PM would be perfect.' },
      { sender: 'agent', text: 'Great! I have reserved a 3:00 PM slot for you on Thursday. I’m sending a confirmation SMS with the address and our agent’s contact details right now.' },
      { sender: 'user', text: 'That was incredibly fast. Thank you so much!' },
      { sender: 'agent', text: 'You’re very welcome! Let us know if you need anything else. Have a wonderful day!' }
    ]
  },
  buying: {
    title: 'Buy/Sell Inquiry',
    dialogue: [
      { sender: 'agent', text: 'Thank you for calling PropCall Real Estate. Are you looking to purchase a new home or list your current property?' },
      { sender: 'user', text: 'Hi, I’m interested in buying. I saw a listing online for a 4-bedroom house on Oak Street.' },
      { sender: 'agent', text: 'Ah, the Oak Street estate! It is a beautiful property featuring a private pool and a recently renovated kitchen. Are you currently pre-approved for a mortgage?' },
      { sender: 'user', text: 'Yes, I have my pre-approval letter ready for up to $650,000.' },
      { sender: 'agent', text: 'That is perfect. The listing price is $599,000, so it fits nicely within your budget. We have an VIP walkthrough tomorrow at 11:00 AM. Would you like me to register you?' },
      { sender: 'user', text: 'Yes, please sign me up for that.' },
      { sender: 'agent', text: 'You are all set! I’ve sent the registration pass and listing brochure to your phone. Our buying agent will meet you at the front gate tomorrow.' },
      { sender: 'user', text: 'Awesome, thanks for the help!' }
    ]
  },
  booking: {
    title: 'Appointment Valuation',
    dialogue: [
      { sender: 'agent', text: 'Hello! You’ve reached PropCall. I can help you schedule a home valuation or consultation. What is the address of the property?' },
      { sender: 'user', text: 'Hi, I want a valuation for my condo at Skyview Towers, Apt 12B.' },
      { sender: 'agent', text: 'Understood. Skyview Towers is a hot area! We can dispatch our senior valuation expert to assess your condo. Would Wednesday at 10:00 AM or Friday at 3:00 PM work better for you?' },
      { sender: 'user', text: 'Friday at 3:00 PM works much better for me.' },
      { sender: 'agent', text: 'Perfect. I have booked your valuation appointment for Friday at 3:00 PM. Agent Sarah will meet you there. I’ve sent a confirmation link to your phone.' },
      { sender: 'user', text: 'Great, thank you for scheduling this so easily.' },
      { sender: 'agent', text: 'It’s my pleasure! We look forward to helping you sell your home. Goodbye!' }
    ]
  }
}

export default function LandingPage() {
  const [isCalling, setIsCalling] = useState(false)
  const [objective, setObjective] = useState<'rental' | 'buying' | 'booking'>('rental')
  const [selectedVoice, setSelectedVoice] = useState('Sarah (Warm)')
  const [currentDialogue, setCurrentDialogue] = useState<Array<{ sender: string; text: string }>>([])
  const [dialogueIndex, setDialogueIndex] = useState(0)
  const [isYearly, setIsYearly] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  const transcriptEndRef = useRef<HTMLDivElement>(null)

  // Auto Scroll Chat
  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [currentDialogue])

  // Dialogue Simulation Effect
  useEffect(() => {
    let timer: NodeJS.Timeout
    if (isCalling && dialogueIndex < OBJECTIVES[objective].dialogue.length) {
      const currentLine = OBJECTIVES[objective].dialogue[dialogueIndex]
      // Simulating talking delay
      const delay = currentLine.sender === 'agent' ? 2500 : 2000
      timer = setTimeout(() => {
        setCurrentDialogue(prev => [...prev, currentLine])
        setDialogueIndex(prev => prev + 1)
      }, delay)
    } else if (isCalling && dialogueIndex >= OBJECTIVES[objective].dialogue.length) {
      // Auto hang up after a short delay
      timer = setTimeout(() => {
        setIsCalling(false)
      }, 3500)
    }
    return () => clearTimeout(timer)
  }, [isCalling, dialogueIndex, objective])

  const startCallSim = () => {
    setIsCalling(true)
    setCurrentDialogue([])
    setDialogueIndex(0)
  }

  const stopCallSim = () => {
    setIsCalling(false)
    setCurrentDialogue([])
    setDialogueIndex(0)
  }

  return (
    <div className="min-h-screen gradient-mesh selection:bg-brand-300 selection:text-brand-950">
      
      {/* --- HEADER --- */}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b divider">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-brand-600 p-2 rounded-xl text-white shadow-glow-teal flex items-center justify-center">
              <Bot className="w-5 h-5 animate-pulse-slow" />
            </div>
            <span className="text-xl font-bold tracking-tight text-brand-950 flex items-center gap-1">
              PropCall <span className="text-[11px] font-bold text-accent-600 bg-accent-100 px-2 py-0.5 rounded-full uppercase tracking-wider">AI</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium text-text-2">
            <a href="#features" className="hover:text-brand-600 transition-colors">Features</a>
            <a href="#demo" className="hover:text-brand-600 transition-colors">Interactive Demo</a>
            <a href="#dashboard" className="hover:text-brand-600 transition-colors">Dashboard Preview</a>
            <a href="#pricing" className="hover:text-brand-600 transition-colors">Pricing</a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a href="/login" className="btn-secondary px-4 py-2">
              Sign In
            </a>
            <a href="/signup" className="btn-primary px-4 py-2">
              Start Free Trial <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-text-2 hover:bg-brand-100 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b divider px-4 pt-2 pb-6 space-y-3 flex flex-col">
            <a 
              href="#features" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-brand-50"
            >
              Features
            </a>
            <a 
              href="#demo" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-brand-50"
            >
              Interactive Demo
            </a>
            <a 
              href="#dashboard" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-brand-50"
            >
              Dashboard Preview
            </a>
            <a 
              href="#pricing" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-brand-50"
            >
              Pricing
            </a>
            <div className="pt-4 border-t divider flex flex-col gap-2">
              <a href="/login" className="btn-secondary w-full text-center">Sign In</a>
              <a href="/signup" className="btn-primary w-full text-center">Start Free Trial</a>
            </div>
          </div>
        )}
      </header>

      {/* --- HERO SECTION --- */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            <div className="lg:col-span-7 text-center lg:text-left space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" /> Next-Gen Real Estate SaaS
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gradient-hero leading-[1.1]">
                Automate Real Estate Calls With AI Voice Agents
              </h1>
              <p className="text-base sm:text-lg text-text-2 max-w-xl mx-auto lg:mx-0">
                Qualify buyer leads, schedule property viewings, rent out apartments, and answer listings questions 24/7 with human-like AI voice assistants.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <a href="#demo" className="btn-primary px-6 py-3 text-sm">
                  <Phone className="w-4 h-4 mr-2 animate-bounce" /> Test Demo Call
                </a>
                <a href="#features" className="btn-secondary px-6 py-3 text-sm">
                  Explore Features
                </a>
              </div>

              <div className="pt-6 grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0 border-t divider">
                <div>
                  <h3 className="text-2xl font-bold text-brand-900">24/7</h3>
                  <p className="text-xs text-text-3 font-medium">Availability</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-brand-900">80%+</h3>
                  <p className="text-xs text-text-3 font-medium">Lower Cost/Lead</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-brand-900">10x</h3>
                  <p className="text-xs text-text-3 font-medium">Faster Booking</p>
                </div>
              </div>
            </div>

            {/* Calling Simulation Preview */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-md card-glow p-6 bg-white/90 backdrop-blur-md relative overflow-hidden animate-float">
                <div className="absolute top-0 right-0 p-3">
                  <span className="flex h-3.5 w-3.5 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-accent-500"></span>
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-6 border-b divider pb-4">
                  <div className="bg-brand-100 p-2.5 rounded-xl text-brand-600">
                    <Volume2 className="w-6 h-6 animate-pulse-slow" />
                  </div>
                  <div>
                    <h3 className="text-[14px] font-bold text-brand-950">Active Calling Agent</h3>
                    <p className="text-[11px] text-text-3 font-medium">Sarah - Rental Specialist</p>
                  </div>
                </div>

                {/* Simulated Call View */}
                <div className="h-64 rounded-xl bg-brand-50/50 p-4 border divider overflow-y-auto space-y-3 flex flex-col justify-end">
                  {!isCalling && currentDialogue.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full bg-brand-100 flex items-center justify-center text-brand-600">
                          <Bot className="w-8 h-8" />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-brand-900">Agent Ready to Call</h4>
                        <p className="text-[11px] text-text-3 max-w-[240px]">Select an objective below and start the interactive mock call.</p>
                      </div>
                      <button onClick={startCallSim} className="btn-primary px-5 py-2 text-xs">
                        <Play className="w-3.5 h-3.5 mr-1.5" /> Start Call
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* Active Waveform */}
                      <div className="flex items-center justify-center gap-1 h-12 mb-4 border-b divider pb-3">
                        <div className="waveform-bar h-8"></div>
                        <div className="waveform-bar h-4"></div>
                        <div className="waveform-bar h-10"></div>
                        <div className="waveform-bar h-6"></div>
                        <div className="waveform-bar h-8"></div>
                        <div className="waveform-bar h-12"></div>
                        <div className="waveform-bar h-5"></div>
                        <div className="waveform-bar h-9"></div>
                        <div className="waveform-bar h-4"></div>
                      </div>

                      {/* Chat messages */}
                      <div className="space-y-3 max-h-40 overflow-y-auto pr-1">
                        {currentDialogue.map((msg, idx) => (
                          <div
                            key={idx}
                            className={`flex flex-col max-w-[85%] ${
                              msg.sender === 'agent' 
                                ? 'bg-brand-600 text-white rounded-2xl rounded-tl-none self-start p-3 text-[12px]' 
                                : 'bg-white text-brand-950 border border-brand-200 rounded-2xl rounded-tr-none self-end ml-auto p-3 text-[12px]'
                            }`}
                          >
                            <span className="text-[9px] font-bold opacity-60 uppercase mb-1">
                              {msg.sender === 'agent' ? 'AI Voice Agent' : 'Prospective Lead'}
                            </span>
                            <p className="leading-relaxed font-medium">{msg.text}</p>
                          </div>
                        ))}
                        <div ref={transcriptEndRef} />
                      </div>

                      {isCalling && dialogueIndex < OBJECTIVES[objective].dialogue.length && (
                        <div className="flex items-center gap-1.5 text-[10px] text-text-3 font-semibold italic animate-pulse pl-1 pt-1">
                          <Bot className="w-3.5 h-3.5" /> Agent is speaking...
                        </div>
                      )}

                      <button onClick={stopCallSim} className="btn-secondary bg-red-50 hover:bg-red-100 hover:text-red-700 hover:border-red-200 border-red-100 text-red-600 w-full py-2 text-xs mt-3 flex items-center justify-center">
                        <Square className="w-3 h-3 mr-1.5 fill-red-600" /> End Call Simulation
                      </button>
                    </>
                  )}
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section id="features" className="py-20 bg-white border-y divider">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand-600">Tailored For Real Estate</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-brand-950">
              Powerful Features To Automate Conversations
            </h3>
            <p className="text-sm text-text-3">
              Free up your real estate agents from cold-calling and repetitive admin tasks. Let AI handle the qualified lead acquisition.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="card-surface p-6 space-y-4">
              <div className="w-10 h-10 rounded-lg bg-brand-100 flex items-center justify-center text-brand-600">
                <Clock className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-brand-950">24/7 Instant Response</h4>
              <p className="text-xs text-text-2 leading-relaxed">
                Leads inquiring about a listing at midnight get answered immediately. Never lose a deal to delayed follow-ups.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card-surface p-6 space-y-4">
              <div className="w-10 h-10 rounded-lg bg-brand-100 flex items-center justify-center text-brand-600">
                <Calendar className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-brand-950">Smart Calendar Booking</h4>
              <p className="text-xs text-text-2 leading-relaxed">
                Connects directly to Google Calendar or Calendly to schedule viewings and listing consultations in real-time.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card-surface p-6 space-y-4">
              <div className="w-10 h-10 rounded-lg bg-brand-100 flex items-center justify-center text-brand-600">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-brand-950">Lead Qualification</h4>
              <p className="text-xs text-text-2 leading-relaxed">
                Qualify leads by asking about pre-approvals, budget limits, lease dates, and preferences before passing them to agents.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="card-surface p-6 space-y-4">
              <div className="w-10 h-10 rounded-lg bg-brand-100 flex items-center justify-center text-brand-600">
                <Bot className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-brand-950">Natural Speech Engine</h4>
              <p className="text-xs text-text-2 leading-relaxed">
                Custom voice synthesizers configured with sub-100ms latency to deliver fluid, natural conversations that sound incredibly human.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="card-surface p-6 space-y-4">
              <div className="w-10 h-10 rounded-lg bg-brand-100 flex items-center justify-center text-brand-600">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-brand-950">SMS & CRM Sync</h4>
              <p className="text-xs text-text-2 leading-relaxed">
                Instantly drops qualified call transcripts, summary cards, and contact information into your CRM (Hubspot, Salesforce, etc.).
              </p>
            </div>

            {/* Feature 6 */}
            <div className="card-surface p-6 space-y-4">
              <div className="w-10 h-10 rounded-lg bg-brand-100 flex items-center justify-center text-brand-600">
                <Shield className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-brand-950">Stripe Payments Built-In</h4>
              <p className="text-xs text-text-2 leading-relaxed">
                Collect deposits, hold bookings, or list subscription plans for property builders directly via secure Stripe workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- INTERACTIVE DEMO (WIDGET SIMULATOR) --- */}
      <section id="demo" className="py-20 bg-brand-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-1 bg-brand-100 text-brand-700 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                Interactive Playground
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-950">
                Configure & Test Your Voice Agent Instantly
              </h2>
              <p className="text-sm text-text-2 leading-relaxed">
                Customize parameters like calling objectives and agent voices, then start the call simulation on the right. Experience the live transcript and speech waveform response.
              </p>

              <div className="space-y-4 bg-white p-5 rounded-2xl border divider shadow-soft">
                {/* Voice Select */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-brand-950 block">Select AI Voice Agent</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Sarah (Warm)', 'James (Corp)', 'Emily (Friendly)'].map(voice => (
                      <button
                        key={voice}
                        onClick={() => setSelectedVoice(voice)}
                        className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all border text-center ${
                          selectedVoice === voice 
                            ? 'bg-brand-600 text-white border-brand-600' 
                            : 'bg-white text-text-2 border-brand-200 hover:bg-brand-50'
                        }`}
                      >
                        {voice}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Objective Select */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-brand-950 block">Choose Call Objective</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(Object.keys(OBJECTIVES) as Array<keyof typeof OBJECTIVES>).map(key => (
                      <button
                        key={key}
                        onClick={() => {
                          setObjective(key)
                          stopCallSim()
                        }}
                        className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all border text-center ${
                          objective === key 
                            ? 'bg-brand-600 text-white border-brand-600' 
                            : 'bg-white text-text-2 border-brand-200 hover:bg-brand-50'
                        }`}
                      >
                        {OBJECTIVES[key].title}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Phone/Simulator Right Side */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-md bg-white border divider rounded-3xl p-6 shadow-elevated relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-4 bg-brand-100 flex items-center justify-center">
                  <div className="w-24 h-4 rounded-b-xl bg-brand-700"></div>
                </div>

                <div className="text-center space-y-1 mt-4 mb-6">
                  <h3 className="text-lg font-bold text-brand-950">PropCall Simulated Device</h3>
                  <p className="text-xs text-text-3 font-semibold">Active Objective: {OBJECTIVES[objective].title}</p>
                </div>

                {/* Call Panel */}
                <div className="bg-brand-50 rounded-2xl border divider p-4 space-y-4">
                  {isCalling ? (
                    <div className="space-y-4">
                      {/* Active calling stats */}
                      <div className="flex items-center justify-between border-b divider pb-3">
                        <div className="flex items-center gap-2">
                          <span className="status-dot bg-accent-500 animate-ping"></span>
                          <span className="text-xs font-bold text-brand-900">Connected</span>
                        </div>
                        <span className="text-xs font-bold text-brand-700 bg-brand-100 px-2 py-0.5 rounded">
                          Voice: {selectedVoice}
                        </span>
                      </div>

                      {/* Animated Audio Wave */}
                      <div className="flex justify-center items-center gap-1.5 h-16 bg-white rounded-xl border border-brand-100 shadow-inner">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(n => (
                          <div 
                            key={n} 
                            className="waveform-bar bg-brand-500 w-1.5 rounded-full" 
                            style={{ 
                              animationDelay: `${n * 0.1}s`,
                              height: `${Math.floor(Math.random() * 24) + 12}px` 
                            }}
                          ></div>
                        ))}
                      </div>

                      {/* Live conversation */}
                      <div className="h-44 overflow-y-auto space-y-3 pr-1 border border-brand-100 bg-white p-3 rounded-xl">
                        {currentDialogue.map((msg, idx) => (
                          <div
                            key={idx}
                            className={`p-2.5 rounded-xl text-xs max-w-[90%] font-semibold ${
                              msg.sender === 'agent'
                                ? 'bg-brand-600 text-white rounded-tl-none mr-auto'
                                : 'bg-brand-100 text-brand-950 rounded-tr-none ml-auto'
                            }`}
                          >
                            <p>{msg.text}</p>
                          </div>
                        ))}
                        <div ref={transcriptEndRef} />
                      </div>

                      <button 
                        onClick={stopCallSim}
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center transition-all duration-150"
                      >
                        <Square className="w-3.5 h-3.5 mr-2 fill-white" /> Disconnect Call Simulation
                      </button>
                    </div>
                  ) : (
                    <div className="py-8 flex flex-col items-center justify-center text-center space-y-4">
                      <div className="w-16 h-16 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center shadow-soft">
                        <Phone className="w-8 h-8" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-brand-950">Ready to Dial</h4>
                        <p className="text-xs text-text-3 max-w-[260px]">Test our real estate voice agent AI flow instantly.</p>
                      </div>
                      <button 
                        onClick={startCallSim}
                        className="btn-primary w-full max-w-[200px] py-2.5 text-xs shadow-glow-teal"
                      >
                        <Play className="w-3.5 h-3.5 mr-1.5" /> Start Call
                      </button>
                    </div>
                  )}
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- DASHBOARD PREVIEW --- */}
      <section id="dashboard" className="py-20 bg-white border-y divider">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand-600">Full Insights Panel</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-brand-950">
              Manage Leads & Call Transcripts Effortlessly
            </h3>
            <p className="text-sm text-text-3">
              See detailed analytics of calls made by your AI voice agents, qualify real estate appointments, and download text transcript lists.
            </p>
          </div>

          {/* Interactive Mock Dashboard */}
          <div className="bg-brand-50 border divider rounded-2xl p-6 shadow-elevated space-y-6">
            
            {/* Top row cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="stat-card p-4 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-[11px] text-text-3 font-semibold">Total Calls Handled</p>
                  <h4 className="text-xl font-bold text-brand-950">1,248</h4>
                </div>
                <div className="bg-brand-100 p-2 rounded-lg text-brand-600"><Phone className="w-4 h-4" /></div>
              </div>

              <div className="stat-card p-4 flex items-center justify-between" style={{ borderLeftColor: '#10b981' }}>
                <div className="space-y-1">
                  <p className="text-[11px] text-text-3 font-semibold">Lead Conversion Rate</p>
                  <h4 className="text-xl font-bold text-brand-950">84.2%</h4>
                </div>
                <div className="bg-accent-100 p-2 rounded-lg text-accent-600"><TrendingUp className="w-4 h-4" /></div>
              </div>

              <div className="stat-card p-4 flex items-center justify-between" style={{ borderLeftColor: '#f59e0b' }}>
                <div className="space-y-1">
                  <p className="text-[11px] text-text-3 font-semibold">Appts Booked</p>
                  <h4 className="text-xl font-bold text-brand-950">342</h4>
                </div>
                <div className="bg-amber-100 p-2 rounded-lg text-amber-600"><Calendar className="w-4 h-4" /></div>
              </div>

              <div className="stat-card p-4 flex items-center justify-between" style={{ borderLeftColor: '#6366f1' }}>
                <div className="space-y-1">
                  <p className="text-[11px] text-text-3 font-semibold">Active AI Agents</p>
                  <h4 className="text-xl font-bold text-brand-950">8 / 10</h4>
                </div>
                <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600"><Bot className="w-4 h-4" /></div>
              </div>
            </div>

            {/* Bottom half: Tables & Charts */}
            <div className="grid lg:grid-cols-12 gap-6">
              
              {/* Call logs list */}
              <div className="lg:col-span-7 bg-white p-5 rounded-xl border divider shadow-soft space-y-4">
                <div className="flex justify-between items-center border-b divider pb-3">
                  <h4 className="text-sm font-bold text-brand-950">Recent Calls & Lead Status</h4>
                  <span className="text-[10px] bg-brand-100 text-brand-700 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Live Feed</span>
                </div>

                <div className="divide-y divider">
                  {[
                    { lead: 'John Doe', phone: '+1 555-0199', type: '2BHK Rent', status: 'Qualified', time: '5m ago' },
                    { lead: 'David Smith', phone: '+1 555-0182', type: 'Buy Oak St', status: 'Appt Booked', time: '14m ago' },
                    { lead: 'Sarah Jones', phone: '+1 555-0177', type: 'Condo Valuation', status: 'Pending Review', time: '1h ago' },
                    { lead: 'Emily Taylor', phone: '+1 555-0155', type: 'Listing Inquiry', status: 'Qualified', time: '2h ago' }
                  ].map((call, idx) => (
                    <div key={idx} className="py-3 flex items-center justify-between text-xs">
                      <div>
                        <h5 className="font-bold text-brand-950">{call.lead}</h5>
                        <p className="text-text-3 font-medium text-[10px]">{call.phone} • {call.type}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`badge ${
                          call.status === 'Qualified' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                          call.status === 'Appt Booked' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                          'bg-amber-50 text-amber-700 border-amber-100'
                        }`}>
                          {call.status}
                        </span>
                        <span className="text-text-3 text-[10px] font-medium">{call.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Analytics graph mock */}
              <div className="lg:col-span-5 bg-white p-5 rounded-xl border divider shadow-soft space-y-4">
                <div className="flex justify-between items-center border-b divider pb-3">
                  <h4 className="text-sm font-bold text-brand-950">Weekly Call Engagement</h4>
                  <span className="text-[10px] text-text-3 font-semibold">Past 7 days</span>
                </div>

                {/* SVG mock line chart */}
                <div className="h-44 flex flex-col justify-between pt-4">
                  <div className="flex-1 relative flex items-end">
                    <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                      {/* Grid lines */}
                      <line x1="0" y1="10" x2="100" y2="10" stroke="rgba(30,77,183,0.05)" strokeWidth="0.5" />
                      <line x1="0" y1="20" x2="100" y2="20" stroke="rgba(30,77,183,0.05)" strokeWidth="0.5" />
                      <line x1="0" y1="30" x2="100" y2="30" stroke="rgba(30,77,183,0.05)" strokeWidth="0.5" />
                      
                      {/* Chart line */}
                      <path 
                        d="M 0,35 Q 15,20 30,28 T 60,10 T 90,5 T 100,12" 
                        fill="none" 
                        stroke="url(#tealGradient)" 
                        strokeWidth="2" 
                      />
                      
                      {/* Gradients */}
                      <defs>
                        <linearGradient id="tealGradient" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#14a8b5" />
                          <stop offset="100%" stopColor="#10b981" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  
                  {/* Axis labels */}
                  <div className="flex justify-between text-[9px] text-text-3 font-bold pt-2 border-t divider">
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>
                    <span>Sun</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* --- PRICING SECTION --- */}
      <section id="pricing" className="py-20 bg-brand-50/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand-600">Fair Pricing Plans</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-brand-950">
              Simple Subscription Tiers For Any Agency
            </h3>
            
            {/* Toggle monthly / yearly */}
            <div className="flex items-center justify-center gap-3 pt-4">
              <span className={`text-xs font-bold ${!isYearly ? 'text-brand-950' : 'text-text-3'}`}>Monthly billing</span>
              <button 
                onClick={() => setIsYearly(!isYearly)}
                className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none bg-brand-600"
              >
                <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${isYearly ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
              <span className={`text-xs font-bold ${isYearly ? 'text-brand-950' : 'text-text-3'} flex items-center gap-1`}>
                Yearly billing <span className="text-[10px] text-accent-700 bg-accent-100 px-1.5 py-0.5 rounded-full font-bold uppercase">Save 20%</span>
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
            {/* Tier 1: Free */}
            <div className="bg-white rounded-2xl border divider p-6 flex flex-col justify-between shadow-soft">
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-text-3">Free</h4>
                <div className="flex items-baseline text-brand-950">
                  <span className="text-4xl font-extrabold">$0</span>
                  <span className="text-xs font-semibold ml-1">/month</span>
                </div>
                <p className="text-xs text-text-2">Perfect for trying out PropCall AI voice capabilities.</p>
                <div className="border-t divider pt-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-text-2">
                    <Check className="w-4 h-4 text-emerald-600" /> 1 Active AI Agent
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-text-2">
                    <Check className="w-4 h-4 text-emerald-600" /> 5 Call Bookings/mo
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-text-2">
                    <Check className="w-4 h-4 text-emerald-600" /> Basic Call Transcripts
                  </div>
                </div>
              </div>
              <a href="/signup" className="btn-secondary w-full py-2.5 text-xs font-bold mt-8">Start Free</a>
            </div>

            {/* Tier 2: Pro */}
            <div className="bg-white rounded-2xl border-2 border-brand-500 p-6 flex flex-col justify-between shadow-elevated relative">
              <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-brand-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-glow-teal">
                Most Popular
              </div>
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-brand-700">Pro</h4>
                <div className="flex items-baseline text-brand-950">
                  <span className="text-4xl font-extrabold">
                    ${isYearly ? '39' : '49'}
                  </span>
                  <span className="text-xs font-semibold ml-1">/month</span>
                </div>
                <p className="text-xs text-text-2">Ideal for growing real estate agencies and brokers.</p>
                <div className="border-t divider pt-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-text-2">
                    <Check className="w-4 h-4 text-brand-600" /> 10 Active AI Agents
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-text-2">
                    <Check className="w-4 h-4 text-brand-600" /> 99 Call Bookings/mo
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-text-2">
                    <Check className="w-4 h-4 text-brand-600" /> Advanced CRM Integration
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-text-2">
                    <Check className="w-4 h-4 text-brand-600" /> SMS Follow-Ups
                  </div>
                </div>
              </div>
              <a href="/signup" className="btn-primary w-full py-2.5 text-xs font-bold mt-8 shadow-glow-teal">Upgrade to Pro</a>
            </div>

            {/* Tier 3: Business */}
            <div className="bg-white rounded-2xl border divider p-6 flex flex-col justify-between shadow-soft">
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-text-3">Business</h4>
                <div className="flex items-baseline text-brand-950">
                  <span className="text-4xl font-extrabold">
                    ${isYearly ? '159' : '199'}
                  </span>
                  <span className="text-xs font-semibold ml-1">/month</span>
                </div>
                <p className="text-xs text-text-2">For large brokerages requiring custom integrations.</p>
                <div className="border-t divider pt-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-text-2">
                    <Check className="w-4 h-4 text-emerald-600" /> Unlimited AI Agents
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-text-2">
                    <Check className="w-4 h-4 text-emerald-600" /> Unlimited Bookings
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-text-2">
                    <Check className="w-4 h-4 text-emerald-600" /> Custom Voice Models
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-text-2">
                    <Check className="w-4 h-4 text-emerald-600" /> Dedicated API Access
                  </div>
                </div>
              </div>
              <a href="/signup" className="btn-secondary w-full py-2.5 text-xs font-bold mt-8">Talk to Sales</a>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-brand-950 text-white/70 py-12 border-t divider">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-8">
          
          {/* Logo & Branding */}
          <div className="space-y-4 col-span-2">
            <div className="flex items-center gap-2">
              <div className="bg-brand-600 p-2 rounded-xl text-white">
                <Bot className="w-5 h-5" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">PropCall AI</span>
            </div>
            <p className="text-xs max-w-sm">
              PropCall AI builds state-of-the-art voice agents that automate lead generation, qualify inquiries, and streamline property viewings for modern real estate brokerages.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold text-white uppercase tracking-wider">Product</h5>
            <ul className="space-y-2 text-xs">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#demo" className="hover:text-white transition-colors">Playground Demo</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing Plans</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold text-white uppercase tracking-wider">Company</h5>
            <p className="text-xs">
              support@propcall.ai<br />
              San Francisco, CA
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center text-xs">
          <span>&copy; {new Date().getFullYear()} PropCall AI. All rights reserved. Designed & Developed By <a href="https://kaxon.in" target="_blank" rel="noopener noreferrer" className="text-brand-400 hover:text-brand-300 font-bold transition-colors">KAXON</a></span>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

    </div>
  )
}
