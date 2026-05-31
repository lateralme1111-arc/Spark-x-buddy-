/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Rocket, Zap, ShieldCheck, Mail, Send, Award, Phone,
  MapPin, Menu, X, ArrowRight, Sparkles, Play, Flame,
  Trophy, GraduationCap, Users, History, Calendar, Key, Check, Info, ShieldAlert
} from "lucide-react";

import { LEVEL_DEFAULTS, PUBLIC_FAQS, BLOG_ARTICLES, CAREER_PATHWAYS } from "./data";
import ProgramsView from "./components/ProgramsView";
import ProjectsView from "./components/ProjectsView";
import SchoolsView from "./components/SchoolsView";
import PricingView from "./components/PricingView";
import DashboardStudent from "./components/DashboardStudent";
import DashboardParent from "./components/DashboardParent";
import DashboardSchool from "./components/DashboardSchool";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home"); // home, programs, projects, schools, pricing, blog, about, contact
  const [dashboardRole, setDashboardRole] = useState<"student" | "parent" | "school" | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeTimelineStep, setActiveTimelineStep] = useState(0);

  // Quick State helpers for simulated level player initialization
  const [simLevel, setSimLevel] = useState(1);

  // Contact form state
  const [contactForm, setContactForm] = useState({ name: "", email: "", topic: "general", message: "" });
  const [contactSuccess, setContactSuccess] = useState(false);

  // Newsletter signup state
  const [newsEmail, setNewsEmail] = useState("");
  const [newsSuccess, setNewsSuccess] = useState(false);

  // Standard interactive Navigation triggers
  const navigateToPage = (pageName: string) => {
    setDashboardRole(null);
    setCurrentPage(pageName);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleEnterDashboard = (role: "student" | "parent" | "school", prepopulatedLevel = 1) => {
    setSimLevel(prepopulatedLevel);
    setDashboardRole(role);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email) {
      alert("Please enter both Name and Email address to lodge your ticket!");
      return;
    }
    setContactSuccess(true);
    setTimeout(() => {
      setContactSuccess(false);
      setContactForm({ name: "", email: "", topic: "general", message: "" });
      alert("Inquiry Dispatched! One of our academic support architects will reply within 3 hours.");
    }, 1000);
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsEmail.trim()) return;
    setNewsSuccess(true);
    setTimeout(() => {
      setNewsSuccess(false);
      setNewsEmail("");
      alert("Joined! Welcome to the Spark Buddy family. Prepare for weekly prompt tips and AI guides.");
    }, 1000);
  };

  const timelineSteps = [
    {
      title: "Level 1: Connect",
      age: "Class 6–8",
      meta: "4 Weeks • AI Explorer",
      summary: "Students learn foundational prompt formulations, model latency definitions, and assemble interactive comic helper grids."
    },
    {
      title: "Level 2: Build",
      age: "Class 8–10",
      meta: "8 Weeks • AI Builder",
      summary: "Introduces basic Python scripts, loops, data casting, and connecting LLM model endpoints through secure custom API schemas."
    },
    {
      title: "Level 3: Grow",
      age: "Class 10–12",
      meta: "16 Weeks • AI Innovator",
      summary: "Deep dive into model weights optimizations, multi-agent frameworks, neural backpropagation algorithms, and incubation startup funding."
    }
  ];

  return (
    <div className="min-h-screen bg-brand-navy text-white selection:bg-brand-blue selection:text-brand-navy">
      
      {/* Top Header Persistent Navigation Bar (Section 1.2 / P0 Phase 1) */}
      <header className="sticky top-0 z-50 bg-[#0A0F2E]/95 border-b border-brand-purple/20 backdrop-blur-md">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          
          {/* Logo with futuristic look */}
          <button
            onClick={() => navigateToPage("home")}
            className="flex items-center gap-2 text-xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-[#7B2FFF] select-none hover:opacity-90 transition cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-brand-blue shrink-0 block" />
            SPARK X BUDDY
          </button>

          {/* Desktop Sitemap Menu */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-zinc-300">
            {[
              { id: "home", label: "Home" },
              { id: "programs", label: "AI Curriculums" },
              { id: "projects", label: "Student Portfolios" },
              { id: "schools", label: "For Schools" },
              { id: "pricing", label: "Pricing Index" },
              { id: "blog", label: "Blog & Guides" },
              { id: "about", label: "About Host" },
              { id: "contact", label: "Contact Us" }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => navigateToPage(item.id)}
                className={`transition-colors py-1 cursor-pointer hover:text-white ${
                  currentPage === item.id && !dashboardRole ? "text-brand-blue border-b-2 border-brand-blue" : ""
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Persona Zone Selector Buttons (Direct Role Simulations) */}
          <div className="hidden lg:flex items-center gap-2">
            <div className="h-6 w-[1px] bg-brand-purple/20 mr-2"></div>
            <span className="text-[9px] font-mono text-zinc-400 uppercase mr-1">SIMULATE COCKPITS:</span>
            
            <button
              onClick={() => handleEnterDashboard("student")}
              className={`px-3 py-1.5 rounded-lg text-[10.5px] font-semibold transition cursor-pointer border ${
                dashboardRole === "student"
                  ? "bg-brand-blue border-brand-blue text-brand-navy shadow-glow-blue font-bold"
                  : "bg-brand-navy/60 border-brand-purple/20 text-white hover:border-brand-blue"
              }`}
            >
              Student L{simLevel}
            </button>
            
            <button
              onClick={() => handleEnterDashboard("parent")}
              className={`px-3 py-1.5 rounded-lg text-[10.5px] font-semibold transition cursor-pointer border ${
                dashboardRole === "parent"
                  ? "bg-brand-blue border-brand-blue text-brand-navy shadow-glow-blue font-bold"
                  : "bg-brand-navy/60 border-brand-purple/20 text-white hover:border-brand-blue"
              }`}
            >
              Parent Deck
            </button>
            
            <button
              onClick={() => handleEnterDashboard("school")}
              className={`px-3 py-1.5 rounded-lg text-[10.5px] font-semibold transition cursor-pointer border ${
                dashboardRole === "school"
                  ? "bg-brand-blue border-brand-blue text-brand-navy shadow-glow-blue font-bold"
                  : "bg-brand-navy/60 border-brand-purple/20 text-white hover:border-brand-blue"
              }`}
            >
              School Lab
            </button>
          </div>

          {/* Hamburger menu for small devices */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 text-zinc-300 hover:text-white"
            aria-label="Responsive Menu Toggle"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown Panels (Section 1.2 CTA Buttons) */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-brand-navy border-t border-brand-purple/20 p-4 space-y-4 animate-fadeIn">
            <div className="flex flex-col gap-2.5 text-sm font-medium">
              {[
                { id: "home", label: "Home" },
                { id: "programs", label: "AI Curriculums" },
                { id: "projects", label: "Student Portfolios" },
                { id: "schools", label: "For Schools" },
                { id: "pricing", label: "Pricing Index" },
                { id: "blog", label: "Blog & Guides" },
                { id: "about", label: "About Host" },
                { id: "contact", label: "Contact Us" }
              ].map(it => (
                <button
                  key={it.id}
                  onClick={() => navigateToPage(it.id)}
                  className="text-left py-1 text-zinc-300 hover:text-white border-b border-brand-purple/5"
                >
                  {it.label}
                </button>
              ))}
            </div>

            <div className="border-t border-brand-purple/10 pt-4 space-y-2">
              <span className="text-[10px] font-mono text-zinc-400 block uppercase">Sandbox Persona Simulations</span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleEnterDashboard("student")}
                  className="bg-brand-purple/20 border border-brand-purple/40 text-brand-blue py-2 rounded text-[10.5px] font-semibold"
                >
                  Student
                </button>
                <button
                  onClick={() => handleEnterDashboard("parent")}
                  className="bg-brand-purple/20 border border-brand-purple/40 text-brand-blue py-2 rounded text-[10.5px] font-semibold"
                >
                  Parent
                </button>
                <button
                  onClick={() => handleEnterDashboard("school")}
                  className="bg-brand-purple/20 border border-brand-purple/40 text-brand-blue py-2 rounded text-[10.5px] font-semibold"
                >
                  School
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Router with Slide and Fade-In Animations (Section 3.5 Animation Principles) */}
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={dashboardRole ? `dashboard-${dashboardRole}` : `page-${currentPage}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            {/* Dashboard Zones */}
            {dashboardRole === "student" && <DashboardStudent initialLevel={simLevel} />}
            {dashboardRole === "parent" && <DashboardParent />}
            {dashboardRole === "school" && <DashboardSchool />}

            {/* Public Layout Pages */}
            {!dashboardRole && (
              <>
                {/* 1. HOME VIEW */}
                {currentPage === "home" && (
                  <div className="space-y-20">
                    
                    {/* Animated Hero Block (Section 2.1 / P0 Hero with Animated Background) */}
                    <div className="relative overflow-hidden py-10 md:py-20 rounded-3xl bg-radial from-[#131b4e] to-brand-navy border border-brand-purple/15 text-center space-y-6">
                      
                      {/* Sub-decorative AI elements */}
                      <span className="inline-flex items-center gap-1.5 bg-brand-blue/10 text-brand-blue border border-brand-blue/30 px-3.5 py-1.5 rounded-full text-xs font-mono select-none">
                        <Rocket className="w-3.5 h-3.5" /> India's Most Engaging AI Program for Class 6–12
                      </span>

                      <h1 className="font-display font-bold text-4xl md:text-7xl leading-tight text-white max-w-4xl mx-auto tracking-tight select-none">
                        Learn AI. <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-purple-400">
                          Build the Future.
                        </span>
                      </h1>

                      <p className="text-zinc-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed select-none">
                        Experiential digital courses mapping cognitive loops, prompt algorithms, API pipelines, and interactive neutral models. Formulate real portfolios that college coordinators trust.
                      </p>

                      <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-4">
                        <button
                          onClick={() => navigateToPage("programs")}
                          className="w-full sm:w-auto bg-brand-blue text-brand-navy hover:scale-102 hover:shadow-glow-blue active:scale-95 transition-all text-xs font-display font-bold px-8 py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                        >
                          Start Free Trial <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEnterDashboard("student", 1)}
                          className="w-full sm:w-auto bg-transparent border border-brand-purple/30 hover:border-brand-blue/50 text-white text-xs font-semibold px-8 py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 text-brand-blue" /> Live Classroom Demo
                        </button>
                      </div>
                    </div>

                    {/* Social Proof Counter Banner (P0 / Section 9.5) */}
                    <div className="bg-[#0C1236]/80 p-5 rounded-2xl border border-brand-purple/10">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center select-none">
                        <div>
                          <div className="text-2xl md:text-3xl font-bold font-display text-brand-blue">1,200+</div>
                          <span className="text-[10px] text-brand-gray tracking-wider uppercase font-mono mt-1 block">Active Students enrolled</span>
                        </div>
                        <div>
                          <div className="text-2xl md:text-3xl font-bold font-display text-brand-orange">45+</div>
                          <span className="text-[10px] text-brand-gray tracking-wider uppercase font-mono mt-1 block">Partnered schools</span>
                        </div>
                        <div>
                          <div className="text-2xl md:text-3xl font-bold font-display text-brand-green">3,400+</div>
                          <span className="text-[10px] text-brand-gray tracking-wider uppercase font-mono mt-1 block">AI Projects Published</span>
                        </div>
                        <div>
                          <div className="text-2xl md:text-3xl font-bold font-display text-purple-400">10k+</div>
                          <span className="text-[10px] text-brand-gray tracking-wider uppercase font-mono mt-1 block">Academic Badges Issued</span>
                        </div>
                      </div>
                    </div>

                    {/* What is Spark X Buddy explainer (Section 2.1) */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center bg-radial from-[#0e1644] to-brand-navy p-8 rounded-3xl border border-brand-purple/10">
                      <div className="space-y-2">
                        <span className="text-[10px] font-mono text-brand-blue font-bold uppercase tracking-wider block">LEARNING PARADIGM SHIFT</span>
                        <h2 className="font-display font-bold text-2xl text-white">What is Spark X Buddy?</h2>
                        <p className="text-xs text-brand-gray leading-relaxed">
                          Generic coding sites teach syntax. We teach analytical modeling, semantic prompt orchestration, and vector frameworks.
                        </p>
                      </div>
                      
                      <div className="p-5 bg-brand-navy rounded-xl border border-brand-purple/5 space-y-2">
                        <span className="text-[10px] text-red-400 font-mono font-bold block">🚨 THE OBSOLETE METHOD</span>
                        <h3 className="text-sm font-bold text-white">Passive syntax learning</h3>
                        <p className="text-[11px] text-brand-gray leading-relaxed">Rote printing instructions that lose engagement. No real-world machine integration. No portfolios.</p>
                      </div>

                      <div className="p-5 bg-brand-navy border border-brand-blue/30 rounded-xl space-y-2 shadow-glow-blue">
                        <span className="text-[10px] text-brand-green font-mono font-bold block">✨ FUTURE DIRECTIVE</span>
                        <h3 className="text-sm font-bold text-white">AI-Powered Experience loops</h3>
                        <p className="text-[11px] text-brand-gray leading-relaxed">Solve daily prompt challenges, earn levels and live titles, code Python interfaces, and verify accomplishments.</p>
                      </div>
                    </div>

                    {/* Interactive Horizontal Learning Journey map (Section 2.1 Learning Journey Map) */}
                    <div className="bg-[#0D153E] border border-brand-purple/20 rounded-3xl p-8 space-y-6">
                      <div className="text-center space-y-2">
                        <span className="text-[10px] font-mono text-[#7B2FFF] uppercase tracking-wider block font-bold">STUDY PATH PROGRESSION MATRIX</span>
                        <h3 className="font-display font-semibold text-2xl text-white">Interactive Horizon Journey MAP</h3>
                        <p className="text-xs text-brand-gray max-w-xl mx-auto">Explore the stages from pre-coding loops in Level 1 directly onto the expert multi-agent pipelines of Level 3.</p>
                      </div>

                      {/* Interactive click row */}
                      <div className="flex flex-col md:flex-row items-center gap-4 justify-between pt-4 border-b border-brand-purple/10 pb-6">
                        {timelineSteps.map((step, i) => (
                          <button
                            key={i}
                            onClick={() => setActiveTimelineStep(i)}
                            className={`flex-1 text-left p-4 rounded-xl border transition duration-200 cursor-pointer ${
                              activeTimelineStep === i
                                ? "bg-brand-navy border-brand-blue shadow-glow-blue"
                                : "bg-brand-navy/40 border-brand-purple/5 hover:border-brand-purple/35 text-zinc-500 hover:text-zinc-300"
                            }`}
                          >
                            <span className="font-mono text-[9.5px] text-brand-orange block font-bold uppercase">{step.age}</span>
                            <h4 className="font-display font-medium text-sm text-white mt-0.5">{step.title}</h4>
                            <span className="text-[10px] text-brand-gray block mt-1">{step.meta}</span>
                          </button>
                        ))}
                      </div>

                      {/* Info Panel response */}
                      <div className="p-5 bg-brand-navy rounded-xl border border-brand-purple/15 animate-fadeIn space-y-2 text-xs">
                        <span className="text-[9.5px] font-mono text-zinc-400 block uppercase font-semibold">STAGE CURRICULUM PROFILE</span>
                        <h4 className="font-display font-semibold text-sm text-white">{timelineSteps[activeTimelineStep].title} Integration</h4>
                        <p className="text-brand-gray leading-relaxed font-sans">{timelineSteps[activeTimelineStep].summary}</p>
                        <button
                          onClick={() => navigateToPage("programs")}
                          className="text-brand-blue hover:underline font-semibold block pt-2 text-[11px]"
                        >
                          View stage courseware outline →
                        </button>
                      </div>
                    </div>

                    {/* Fast Navigation to submodules section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="p-6 bg-brand-navy border border-brand-purple/20 rounded-2xl flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <span className="text-xs text-brand-orange uppercase font-semibold block font-mono">SOCIAL PROOF PREVIEW</span>
                          <h3 className="font-display font-medium text-lg text-white">Student Creative Art Showcase</h3>
                          <p className="text-xs text-brand-gray">Explore 4 interactive student applets equipped with authenticated demo links built in our classrooms.</p>
                        </div>
                        <button
                          onClick={() => navigateToPage("projects")}
                          className="w-full bg-brand-navy/60 border border-brand-purple/30 hover:border-brand-blue text-xs text-brand-blue py-3 rounded-lg font-semibold"
                        >
                          See Live Portfolios
                        </button>
                      </div>

                      <div className="p-6 bg-brand-navy border border-brand-purple/20 rounded-2xl flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <span className="text-xs text-brand-green uppercase font-semibold block font-mono">PARTERNSHIP BENEFIT</span>
                          <h3 className="font-display font-medium text-lg text-white">NEP 2020 School Integrations</h3>
                          <p className="text-xs text-brand-gray">Automate student scores metrics, grant teachers custom scoring panels, and verify achievement degrees.</p>
                        </div>
                        <button
                          onClick={() => navigateToPage("schools")}
                          className="w-full bg-brand-navy/60 border border-brand-purple/30 hover:border-brand-blue text-xs text-brand-blue py-3 rounded-lg font-semibold"
                        >
                          Explore Institutional Bundles
                        </button>
                      </div>
                    </div>

                    {/* FAQ Expandable Accordions (Phase 1 / Section 2.1) */}
                    <div className="max-w-3xl mx-auto space-y-6">
                      <div className="text-center space-y-2">
                        <span className="text-[10px] font-mono text-[#7B2FFF] uppercase tracking-wider block font-bold">ANSWERS TO RAW QUERIES</span>
                        <h2 className="font-display font-bold text-2xl text-white">Frequently Asked Questions</h2>
                        <p className="text-xs text-brand-gray">Everything parents and coordinators need to clarify academic paths.</p>
                      </div>

                      <div className="space-y-3">
                        {PUBLIC_FAQS.map((faq, idx) => {
                          const isOpen = activeFaq === idx;
                          return (
                            <div
                              key={idx}
                              className="border border-brand-purple/20 rounded-xl overflow-hidden bg-brand-navy"
                            >
                              <button
                                onClick={() => setActiveFaq(isOpen ? null : idx)}
                                className="w-full flex justify-between items-center p-4 text-xs font-semibold text-white bg-[#0D153E] hover:bg-brand-purple/10 text-left cursor-pointer transition-colors"
                              >
                                <span>{faq.q}</span>
                                <span className={`text-brand-blue transition-transform duration-200 font-bold ${isOpen ? "rotate-180" : ""}`}>
                                  ▼
                                </span>
                              </button>
                              
                              <AnimatePresence>
                                {isOpen && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="bg-brand-navy px-4 py-3 text-[11px] text-zinc-300 border-t border-brand-purple/10 leading-relaxed font-sans"
                                  >
                                    {faq.a}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. PROGRAMS VIEW */}
                {currentPage === "programs" && (
                  <ProgramsView onNavigateToDashboard={handleEnterDashboard} />
                )}

                {/* 3. PROJECTS VIEW */}
                {currentPage === "projects" && (
                  <ProjectsView />
                )}

                {/* 4. SCHOOLS VIEW */}
                {currentPage === "schools" && (
                  <SchoolsView />
                )}

                {/* 5. PRICING VIEW */}
                {currentPage === "pricing" && (
                  <PricingView onNavigateToDashboard={handleEnterDashboard} />
                )}

                {/* 6. BLOG / RESOURCES VIEW (Section 2.10) */}
                {currentPage === "blog" && (
                  <div className="space-y-12">
                    <div className="text-center max-w-xl mx-auto space-y-3">
                      <h1 className="font-display font-bold text-3xl md:text-4xl text-white">Guides & Academic Resources</h1>
                      <p className="text-xs text-brand-gray">Tutor commentary and safety breakdowns matching Class 6–12 cognitive maturity.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {BLOG_ARTICLES.map((art) => (
                        <div
                          key={art.id}
                          className="bg-[#0D153E] border border-brand-purple/20 rounded-2xl overflow-hidden hover:border-brand-blue/40 transition-all duration-300 flex flex-col justify-between"
                        >
                          <div>
                            <div className="aspect-video w-full bg-brand-navy">
                              <img
                                referrerPolicy="no-referrer"
                                src={art.coverImage}
                                alt={art.title}
                                className="object-cover w-full h-full"
                              />
                            </div>
                            <div className="p-4 space-y-2">
                              <span className="text-[9px] font-mono text-brand-orange uppercase block">{art.category}</span>
                              <h3 className="font-display font-semibold text-sm text-white leading-snug">{art.title}</h3>
                              <p className="text-[11px] text-brand-gray leading-normal">{art.summary}</p>
                            </div>
                          </div>

                          <div className="p-4 pt-0 text-[10px] text-brand-gray flex justify-between items-center border-t border-brand-purple/5 mt-4">
                            <span>{art.author}</span>
                            <span>{art.readTime}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 7. ABOUT VIEW (Section 2.2) */}
                {currentPage === "about" && (
                  <div className="space-y-12 max-w-4xl mx-auto">
                    <div className="space-y-3">
                      <span className="text-[10px] font-mono text-[#7B2FFF] uppercase font-bold tracking-widest block">FOUNDE STATEMENT</span>
                      <h1 className="font-display font-bold text-3xl text-white">Our Mission & Curriculum Philosophy</h1>
                      <p className="text-xs text-brand-gray font-mono">Establishing the Portal for India's Next-Generation Generative Engineers.</p>
                    </div>

                    <div className="bg-[#0D153E] p-6 rounded-2xl border border-brand-purple/20 text-xs leading-relaxed text-zinc-300 space-y-4 font-sans">
                      <h3 className="font-display font-semibold text-white text-sm">"We believe every student deserves to understand and create with AI"</h3>
                      <p>
                        Spark X Buddy was conceived by computer scientists and curriculum architects to address the severe future-skills gap in standard secondary education programs.
                      </p>
                      <p>
                        We prioritize **experimental loop models** over generic syntax learning. Rather than learning how to declare an array in isolation, our students construct study engines, travel assistants, and thermodynamics monitors. Mastery is gamified, visible to parents, and easily certifiable by schools.
                      </p>
                    </div>

                    {/* By the numbers animated stats */}
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="bg-brand-navy p-4 rounded-xl border border-brand-purple/10">
                        <div className="text-xl font-bold font-display text-brand-blue">12 Major</div>
                        <span className="text-[9px] text-brand-gray uppercase tracking-wider block mt-1">Sitemap modules</span>
                      </div>
                      <div className="bg-brand-navy p-4 rounded-xl border border-brand-purple/10">
                        <div className="text-xl font-bold font-display text-[#7B2FFF]">COPPA</div>
                        <span className="text-[9px] text-brand-gray uppercase tracking-wider block mt-1">Safety Compliant</span>
                      </div>
                      <div className="bg-brand-navy p-4 rounded-xl border border-brand-purple/10">
                        <div className="text-xl font-bold font-display text-brand-orange">Class 6–12</div>
                        <span className="text-[9px] text-brand-gray uppercase tracking-wider block mt-1">Target Audience</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 8. CONTACT VIEW */}
                {currentPage === "contact" && (
                  <div className="max-w-2xl mx-auto bg-[#0C1236]/80 p-8 rounded-2xl border border-brand-purple/35 shadow-xl">
                    <div className="text-center space-y-2 mb-6">
                      <h1 className="font-display font-bold text-2xl text-white">Direct Academic Support Desk</h1>
                      <p className="text-xs text-brand-gray">Do you have questions about payments, student panels, or classroom support?</p>
                    </div>

                    {contactSuccess ? (
                      <div className="p-6 bg-brand-green/10 border border-brand-green/35 text-zinc-100 rounded-xl text-center space-y-2.5">
                        <span className="text-2xl block">💬</span>
                        <h4 className="text-xs font-bold uppercase tracking-wider">Inquiry Lodge Complete</h4>
                        <p className="text-[11px] text-zinc-400">One of our coordinator leads will coordinate via the email format provided immediately.</p>
                      </div>
                    ) : (
                      <form onSubmit={handleContactSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-xs text-brand-gray font-semibold block">Full Name</label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Samir Sen"
                              className="w-full bg-brand-navy border border-brand-purple/40 rounded-xl p-3 text-xs text-white outline-none focus:border-brand-blue"
                              value={contactForm.name}
                              onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-xs text-brand-gray font-semibold block">Email Address</label>
                            <input
                              type="email"
                              required
                              placeholder="e.g. samir360@gmail.com"
                              className="w-full bg-brand-navy border border-brand-purple/40 rounded-xl p-3 text-xs text-white outline-none focus:border-brand-blue"
                              value={contactForm.email}
                              onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs text-brand-gray font-semibold block">Inquiry Priority Subject</label>
                          <select
                            className="w-full bg-brand-navy border border-brand-purple/40 rounded-xl p-3 text-xs text-white outline-none focus:border-brand-blue"
                            value={contactForm.topic}
                            onChange={(e) => setContactForm({ ...contactForm, topic: e.target.value })}
                          >
                            <option value="general">General Program Query</option>
                            <option value="billing">Refunds & Razorpay billing</option>
                            <option value="dashboard">Student Cockpit / Quiz lock access</option>
                            <option value="schools">Institutional custom integrations</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs text-brand-gray font-semibold block">Inquiry Context Description</label>
                          <textarea
                            rows={3}
                            required
                            placeholder="Briefly state your academic concerns..."
                            className="w-full bg-brand-navy border border-brand-purple/40 rounded-xl p-3 text-xs text-white outline-none focus:border-brand-blue"
                            value={contactForm.message}
                            onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-brand-blue text-[#0A0F2E] font-display font-medium text-xs py-3 rounded-xl hover:scale-101 active:scale-95 transition"
                        >
                          Dispatch Query
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer System (Section 2.1 / Phase 1) */}
      <footer className="bg-[#0A0F2E] border-t border-brand-purple/25 mt-20 py-12 text-xs font-medium text-brand-gray">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-white text-base">SPARK X BUDDY</h4>
            <p className="text-[11px] text-zinc-400 select-none">
              Futuristic AI Academy equipping Class 6–12 with experiential prompt engineering, neural matrix algorithms, and verified digital project degrees.
            </p>
          </div>

          {/* Links 1 */}
          <div className="space-y-2">
            <h5 className="font-mono text-white text-[10px] tracking-wider uppercase">PUBLIC PLATFORM</h5>
            <div className="flex flex-col gap-1.5 text-[11px] text-zinc-400">
              <button onClick={() => navigateToPage("programs")} className="text-left hover:text-white transition">AI Curriculums</button>
              <button onClick={() => navigateToPage("projects")} className="text-left hover:text-white transition">Student Portfolios</button>
              <button onClick={() => navigateToPage("schools")} className="text-left hover:text-white transition">School Partnerships</button>
              <button onClick={() => navigateToPage("pricing")} className="text-left hover:text-white transition">Pricing Plans</button>
            </div>
          </div>

          {/* Links 2 */}
          <div className="space-y-2">
            <h5 className="font-mono text-white text-[10px] tracking-wider uppercase">SUPPORT HUB</h5>
            <div className="flex flex-col gap-1.5 text-[11px] text-zinc-400">
              <button onClick={() => navigateToPage("contact")} className="text-left hover:text-white transition">Consult Support</button>
              <button onClick={() => navigateToPage("blog")} className="text-left hover:text-white transition">AI Resource Blog</button>
              <button onClick={() => navigateToPage("about")} className="text-left hover:text-white transition">Host Philosophy</button>
              <span className="text-[10px] font-mono text-brand-blue block mt-1">COPPA SAFE PLATFORM</span>
            </div>
          </div>

          {/* Newsletter Signup form (Section 2.1) */}
          <div className="space-y-3">
            <h5 className="font-mono text-white text-[10px] tracking-wider uppercase">WEEKLY PROMPT INSIGHTS</h5>
            {newsSuccess ? (
              <p className="text-brand-green text-[11px]">Enrolled successfully in prompt insights stream!</p>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="name@email.com"
                  className="bg-brand-navy border border-brand-purple/20 rounded-lg p-2.5 text-[11px] text-white flex-1 outline-none focus:border-brand-blue"
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                />
                <button
                  type="submit"
                  className="bg-[#7B2FFF] text-white px-3.5 py-2.5 rounded-lg text-[10px] uppercase font-mono font-bold"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 pt-6 border-t border-brand-purple/10 text-center text-[10px] text-zinc-500">
          <div>© 2026 Spark X Buddy — AI Academy. Proudly engineered under Antigravity. Port 3000 Development Sandbox. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
