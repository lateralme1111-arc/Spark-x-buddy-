/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { BookOpen, HelpCircle, Check, Award, ArrowRight, ShieldCheck, HelpCircle as HelpIcon, Sparkles } from "lucide-react";
import { LEVEL_DEFAULTS } from "../data";

interface ProgramsViewProps {
  onNavigateToDashboard: (role: "student" | "parent" | "school", prepopulatedLevel?: number) => void;
}

export default function ProgramsView({ onNavigateToDashboard }: ProgramsViewProps) {
  const [activeFilter, setActiveFilter] = useState<"all" | "student" | "parent" | "school">("all");
  
  // Quiz State
  const [quizGrade, setQuizGrade] = useState<string>("");
  const [quizIntent, setQuizIntent] = useState<string>("");
  const [quizCoding, setQuizCoding] = useState<string>("");
  const [quizResult, setQuizResult] = useState<any>(null);

  // Enrollment Portal Simulator
  const [enrollingLevel, setEnrollingLevel] = useState<any | null>(null);
  const [isProcessingEnroll, setIsProcessingEnroll] = useState(false);
  const [enrollSuccessCode, setEnrollSuccessCode] = useState<string>("");

  const handleRunQuiz = () => {
    if (!quizGrade || !quizIntent || !quizCoding) {
      alert("Please answer all 3 questions to get a personalized level recommendation!");
      return;
    }

    let recommendedLvl = 1;
    if (quizGrade === "class10-12" || quizCoding === "yes-expert") {
      recommendedLvl = 3;
    } else if (quizGrade === "class8-10" || quizCoding === "yes-basic") {
      recommendedLvl = 2;
    } else {
      recommendedLvl = 1;
    }

    const matchedLevel = LEVEL_DEFAULTS.find(l => l.level === recommendedLvl);
    setQuizResult(matchedLevel);
  };

  const handleEnrollPress = (levelObj: any) => {
    setEnrollingLevel(levelObj);
    setEnrollSuccessCode("");
    setIsProcessingEnroll(false);
  };

  const triggerMockPayment = () => {
    setIsProcessingEnroll(true);
    setTimeout(() => {
      setIsProcessingEnroll(false);
      const isL3 = enrollingLevel.level === 3;
      const successCode = isL3 ? "SB-L3-XP5000" : enrollingLevel.level === 2 ? "SB-L2-XP1500" : "SB-L1-XP500";
      setEnrollSuccessCode(successCode);
    }, 1500);
  };

  const filteredLevels = LEVEL_DEFAULTS.filter(l => {
    if (activeFilter === "all") return true;
    if (activeFilter === "student") return l.level <= 2;
    if (activeFilter === "parent") return l.level <= 3;
    if (activeFilter === "school") return l.level >= 2;
    return true;
  });

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-brand-purple/20 text-brand-blue border border-brand-purple/30 px-3 py-1 rounded-full text-xs font-mono">
          <BookOpen className="w-3.5 h-3.5" /> Three Levels. Infinite Possibilities.
        </div>
        <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight text-white">
          Our Gamified <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-purple">AI Curriculums</span>
        </h1>
        <p className="text-brand-gray text-lg">
          From visual prompt crafting to full industrial neural architectures. Class 6–12 courses optimized for deep logical retention.
        </p>

        {/* Audience Target Filters */}
        <div className="flex flex-wrap justify-center gap-2 pt-4">
          {[
            { id: "all", label: "All Curriculums" },
            { id: "student", label: "Recommended for Middle School" },
            { id: "parent", label: "High School & Up" },
            { id: "school", label: "School Batch Offerings" }
          ].map(btn => (
            <button
              key={btn.id}
              onClick={() => setActiveFilter(btn.id as any)}
              className={`px-4 py-2 rounded-lg text-sm transition-all duration-200 border ${
                activeFilter === btn.id
                  ? "bg-brand-blue border-brand-blue text-brand-navy font-semibold shadow-glow-blue"
                  : "bg-brand-navy/60 border-brand-purple/20 text-white hover:bg-brand-navy hover:border-brand-blue/50"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Levels display Cards (P0 / Phase 1) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredLevels.map((lvl) => (
          <div
            key={lvl.level}
            className="group relative bg-[#0D153E] border border-brand-purple/20 rounded-2xl p-6 hover:border-brand-blue/50 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 hover:shadow-glow-blue"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="bg-brand-purple/30 border border-brand-purple/40 text-brand-blue text-xs font-mono px-2.5 py-1 rounded-md">
                  {lvl.classGrade}
                </span>
                <span className="font-display font-bold text-2xl text-brand-blue">
                  {lvl.price}
                </span>
              </div>

              <h2 className="font-display font-bold text-xl text-white mb-2 group-hover:text-brand-blue transition-colors">
                {lvl.title}
              </h2>
              <p className="text-sm text-gray-300 font-medium mb-6 line-clamp-3">
                {lvl.description}
              </p>

              <div className="space-y-3 border-t border-brand-purple/10 pt-4 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-brand-gray">Duration:</span>
                  <span className="text-white font-mono font-medium">{lvl.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-gray">Format:</span>
                  <span className="text-white font-medium">{lvl.format}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-gray">Badge Unlocked:</span>
                  <span className="text-brand-orange font-mono font-semibold flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 inline" /> {lvl.badge}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-gray">Missions Rewards:</span>
                  <span className="text-brand-green font-mono font-medium">{lvl.xpReward}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => handleEnrollPress(lvl)}
                className="w-full bg-brand-blue text-brand-navy hover:scale-[1.02] active:scale-95 transition-all text-xs font-display font-bold py-3 rounded-lg flex items-center justify-center gap-2"
              >
                Enroll Now <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigateToDashboard("student", lvl.level)}
                className="w-full bg-transparent border border-brand-purple/30 hover:border-brand-blue/50 text-brand-blue font-semibold text-xs py-2 rounded-lg"
              >
                Simulate Classroom Lesson Player
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Which Level quiz (P1 / Phase 2) */}
      <div className="bg-[#0c1236]/80 border border-brand-purple/30 rounded-2xl p-8 max-w-4xl mx-auto shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 bg-brand-purple/20 rounded-xl text-brand-blue border border-brand-purple/20">
            <HelpIcon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display font-bold text-xl text-white">Find Your Fit: Instant Recommendation Quiz</h3>
            <p className="text-xs text-brand-gray">Provide student grade details to match academic potential with curriculum benchmarks.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {/* Question 1 */}
          <div className="space-y-2">
            <label className="text-xs font-mono uppercase text-brand-gray tracking-wider">1. Academic Target Row</label>
            <select
              value={quizGrade}
              onChange={(e) => setQuizGrade(e.target.value)}
              className="w-full bg-brand-navy/60 border border-brand-purple/30 text-white rounded-lg p-3 text-sm focus:border-brand-blue outline-none"
            >
              <option value="">-- Choose Grade Range --</option>
              <option value="class6-8">Class 6 – 8 (Introductory focus)</option>
              <option value="class8-10">Class 8 – 10 (Foundational coding)</option>
              <option value="class10-12">Class 10 – 12 (Advanced neural path)</option>
            </select>
          </div>

          {/* Question 2 */}
          <div className="space-y-2">
            <label className="text-xs font-mono uppercase text-brand-gray tracking-wider">2. Primary Learning Goal</label>
            <select
              value={quizIntent}
              onChange={(e) => setQuizIntent(e.target.value)}
              className="w-full bg-brand-navy/60 border border-brand-purple/30 text-white rounded-lg p-3 text-sm focus:border-brand-blue outline-none"
            >
              <option value="">-- Objective focus --</option>
              <option value="school">Supplemental school NEP credit</option>
              <option value="creative">Generative art & prompt writing</option>
              <option value="engineering">AI development & ML model loops</option>
            </select>
          </div>

          {/* Question 3 */}
          <div className="space-y-2">
            <label className="text-xs font-mono uppercase text-brand-gray tracking-wider">3. Previous Coding Setup</label>
            <select
              value={quizCoding}
              onChange={(e) => setQuizCoding(e.target.value)}
              className="w-full bg-brand-navy/60 border border-brand-purple/30 text-white rounded-lg p-3 text-sm focus:border-brand-blue outline-none"
            >
              <option value="">-- Programming level --</option>
              <option value="none">Total beginner (Never touched code)</option>
              <option value="yes-basic">Have built basic loops or scratch blocks</option>
              <option value="yes-expert">Comfortable with variables/Python</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4 justify-between border-t border-brand-purple/10 pt-6">
          <p className="text-[11px] text-brand-gray max-w-md">Our algorithm pairs mathematical maturity stats with logical prerequisites for high success rates.</p>
          <button
            onClick={handleRunQuiz}
            className="bg-brand-blue text-brand-navy font-display font-medium text-xs px-6 py-3 rounded-lg hover:scale-[1.02] transition"
          >
            Calculate Optimal Level
          </button>
        </div>

        {quizResult && (
          <div className="mt-8 bg-brand-navy border border-brand-blue p-5 rounded-xl flex flex-col md:flex-row justify-between items-center gap-4 animate-fadeIn">
            <div>
              <span className="text-[11.5px] font-mono text-brand-orange font-bold uppercase tracking-wider block">YOUR RECOMMENDED PATHWAY</span>
              <h4 className="text-lg font-bold text-white font-display mt-0.5">{quizResult.title}</h4>
              <p className="text-xs text-brand-gray mt-1 max-w-xl">{quizResult.description}</p>
            </div>
            <button
              onClick={() => handleEnrollPress(quizResult)}
              className="px-5 py-2.5 bg-brand-blue text-brand-navy font-bold text-xs font-display rounded-lg flex items-center gap-2"
            >
              Take Placements <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Comparison Grid (P0 Showcase) */}
      <div className="bg-[#0A0F2E] border border-brand-purple/20 rounded-2xl overflow-hidden mt-12 shadow-md">
        <div className="p-6 border-b border-brand-purple/20 bg-brand-navy/40">
          <h3 className="font-display font-bold text-lg text-white">Full Feature Side-by-Side matrix</h3>
          <p className="text-xs text-brand-gray">Compare course structure, mentorship density, and milestones.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-brand-navy text-[11px] font-mono tracking-wider uppercase text-brand-gray border-b border-brand-purple/20">
              <tr>
                <th className="p-4 pl-6">Curriculum Component</th>
                <th className="p-4">Level 1 — ₹500</th>
                <th className="p-4">Level 2 — ₹1,000</th>
                <th className="p-4">Level 3 — ₹10,000</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-purple/10">
              <tr>
                <td className="p-4 pl-6 font-medium text-white">Live Guided Sessions</td>
                <td className="p-4 text-brand-gray">8 Interactive Sessions</td>
                <td className="p-4 text-brand-gray">16 Interactive Sessions</td>
                <td className="p-4 text-brand-blue font-medium">32 Mentored Live Sessions</td>
              </tr>
              <tr>
                <td className="p-4 pl-6 font-medium text-white">Curriculum Coverage</td>
                <td className="p-4 text-brand-gray">AI Basics, Prompts, Web Helpers</td>
                <td className="p-4 text-brand-gray">Python coding, logic, tool APIs</td>
                <td className="p-4 text-brand-gray font-medium">Neural layers, Multi-Agent, incubation</td>
              </tr>
              <tr>
                <td className="p-4 pl-6 font-medium text-white">Mentorship Structure</td>
                <td className="p-4 text-brand-gray">Standard Peer Chat</td>
                <td className="p-4 text-brand-gray">Weekly group reviews</td>
                <td className="p-4 text-brand-purple font-medium flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> 1:1 Live Startup Mentorship
                </td>
              </tr>
              <tr>
                <td className="p-4 pl-6 font-medium text-white">Portfolio Showcase</td>
                <td className="p-4 text-brand-gray">2 Mini Projects</td>
                <td className="p-4 text-brand-gray">5 Complete Scripts</td>
                <td className="p-4 text-brand-blue font-medium">10+ Capstone Project Pages</td>
              </tr>
              <tr>
                <td className="p-4 pl-6 font-medium text-white">Certificate Verify</td>
                <td className="p-4 text-brand-green">Yes (AI Explorer)</td>
                <td className="p-4 text-brand-green">Yes (AI Builder)</td>
                <td className="p-4 text-brand-green font-medium">Yes (Advanced AI Innovator)</td>
              </tr>
              <tr>
                <td className="p-4 pl-6 font-medium text-white">Streak XP multi</td>
                <td className="p-4 text-brand-gray">Standard</td>
                <td className="p-4 text-brand-gray">1.2x Multiplier</td>
                <td className="p-4 text-brand-orange font-bold">1.8x Pioneer Multiplier</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Mock Enrollment Portal dialog */}
      {enrollingLevel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-brand-navy border border-brand-purple rounded-2xl overflow-hidden shadow-2xl animate-scaleUp">
            <div className="p-6 border-b border-brand-purple/20 bg-[#0c1236]/80 flex justify-between items-center">
              <div>
                <h4 className="font-display font-semibold text-lg text-white">Enrollment Hub</h4>
                <p className="text-xs text-brand-gray">{enrollingLevel.title}</p>
              </div>
              <button
                onClick={() => setEnrollingLevel(null)}
                className="text-brand-gray hover:text-white font-semibold text-sm"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              {!enrollSuccessCode ? (
                <>
                  <div className="bg-brand-purple/10 border border-brand-purple/20 p-4 rounded-xl text-xs space-y-2">
                    <div className="flex justify-between text-white font-medium">
                      <span>Course Fee:</span>
                      <span className="text-brand-blue font-mono">{enrollingLevel.price}</span>
                    </div>
                    <div className="flex justify-between text-brand-gray">
                      <span>GST (Included):</span>
                      <span>₹0.00</span>
                    </div>
                    <hr className="border-brand-purple/10 my-1" />
                    <div className="flex justify-between text-white font-semibold text-sm">
                      <span>Total Invoice:</span>
                      <span className="text-brand-orange">{enrollingLevel.price}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-brand-gray block">Student Email Address</label>
                    <input
                      type="email"
                      placeholder="e.g. sparkxbuddy@gmail.com"
                      className="w-full bg-brand-navy border border-brand-purple/30 rounded-lg p-2.5 text-xs text-white outline-none focus:border-brand-blue"
                      defaultValue="sparkbuddy360@gmail.com"
                    />
                  </div>

                  <div className="bg-amber-500/10 border border-amber-500/20 p-3 rounded-lg text-[11px] text-amber-200 flex gap-2">
                    <ShieldCheck className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
                    <span>Razorpay Live sandbox triggers immediately. Use simulated checkout to bypass manual bank tokens instantly.</span>
                  </div>

                  <button
                    onClick={triggerMockPayment}
                    disabled={isProcessingEnroll}
                    className="w-full bg-brand-blue text-brand-navy font-display font-bold py-3 rounded-xl hover:scale-[1.02] active:scale-95 transition-all text-xs flex items-center justify-center gap-2"
                  >
                    {isProcessingEnroll ? "Connecting Razorpay Gateway..." : `Confirm Payment: ${enrollingLevel.price}`}
                  </button>
                </>
              ) : (
                <div className="text-center py-6 space-y-4">
                  <div className="w-12 h-12 bg-brand-green/20 text-brand-green border border-brand-green rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                    ✓
                  </div>
                  <div>
                    <h5 className="font-display font-semibold text-base text-white">Enrollment Activated!</h5>
                    <p className="text-xs text-brand-gray mt-1">Simulated payment confirmed on Razorpay batch services.</p>
                  </div>
                  
                  <div className="bg-brand-navy/60 border border-brand-blue/30 p-3.5 rounded-xl font-mono text-left space-y-1">
                    <div className="text-[10.5px] text-brand-gray flex justify-between">
                      <span>LICENSE CODE:</span>
                      <span className="text-brand-blue font-bold">{enrollSuccessCode}</span>
                    </div>
                    <div className="text-[10.5px] text-brand-gray flex justify-between">
                      <span>STUDENT:</span>
                      <span className="text-white">SparkBuddy Sandbox</span>
                    </div>
                    <div className="text-[10.5px] text-brand-gray flex justify-between">
                      <span>UNLOCKED BADGE:</span>
                      <span className="text-brand-orange">{enrollingLevel.badge}</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <button
                      onClick={() => {
                        setEnrollingLevel(null);
                        onNavigateToDashboard("student", enrollingLevel.level);
                      }}
                      className="w-full bg-brand-purple text-white font-semibold text-xs py-2.5 rounded-lg hover:bg-brand-purple/80 transition-all"
                    >
                      Enter Student Active Deck
                    </button>
                    <button
                      onClick={() => {
                        setEnrollingLevel(null);
                        onNavigateToDashboard("parent");
                      }}
                      className="w-full bg-transparent border border-brand-purple/20 text-brand-gray hover:text-white text-[11px]"
                    >
                      Give parent monitoring credentials
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
