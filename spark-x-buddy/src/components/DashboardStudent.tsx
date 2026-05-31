/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import {
  Rocket, Zap, Briefcase, Flame, Compass, Wrench, Cpu,
  Terminal, Send, Sparkles, SquareTerminal, FileCode2,
  Network, Layers, ArrowRight, Award, Trophy, Bookmark, Play
} from "lucide-react";
import { SKILL_TREE_NODES, ACHIEVEMENT_BADGES, MISSIONS_LIST, CAREER_PATHWAYS, MOCK_LEADERBOARD } from "../data";
import { SkillNode, Mission } from "../types";

const ICON_MAP: Record<string, any> = {
  SquareTerminal,
  Sparkles,
  FileCode2,
  Network,
  Cpu,
  Layers
};

const LEVEL_TIERS = [
  { max: 200, title: "AI Seedling", unlock: "Basic profile badge" },
  { max: 500, title: "Prompt Apprentice", unlock: "Custom avatar frame" },
  { max: 1000, title: "Code Explorer", unlock: "Bonus mission access" },
  { max: 2500, title: "AI Builder", unlock: "Community leaderboard" },
  { max: 5000, title: "Innovation Champion", unlock: "Mentor chat access" },
  { max: Infinity, title: "Future AI Leader", unlock: "Certificate of Excellence" }
];

export default function DashboardStudent({ initialLevel = 1 }: { initialLevel?: number }) {
  // Setup simulated student metrics starting state
  const baseXP = initialLevel === 3 ? 2600 : initialLevel === 2 ? 800 : 150;
  
  const [xp, setXp] = useState(baseXP);
  const [streak, setStreak] = useState(3);
  const [activeTab, setActiveTab] = useState<"skills" | "career" | "leaderboard" | "chatbot">("skills");
  
  // Dynamic metrics derived from core XP
  const [levelTitle, setLevelTitle] = useState("AI Seedling");
  const [nextMilestoneXP, setNextMilestoneXP] = useState(200);

  // List states
  const [missions, setMissions] = useState<Mission[]>(MISSIONS_LIST);
  const [unlockedSkillIds, setUnlockedSkillIds] = useState<string[]>(["prompt-1"]);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [selectedSkillNode, setSelectedSkillNode] = useState<SkillNode | null>(SKILL_TREE_NODES[0]);

  // Chatbot State
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<any[]>([
    { sender: "buddy", text: "Hey there, Spark buddy! 🌟 I am Buddy, your AI development guide. Ask me any question, or select a topic helper below to test out my logic loop!" }
  ]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Scroll chat to bottom
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  // Calculate dynamic level whenever XP drops or grows
  useEffect(() => {
    let currentTitle = "AI Seedling";
    let nextXP = 200;
    
    for (const tier of LEVEL_TIERS) {
      if (xp < tier.max) {
        currentTitle = tier.title;
        nextXP = tier.max;
        break;
      }
    }
    
    if (xp >= 5000) {
      currentTitle = "Future AI Leader";
      nextXP = 10000;
    }

    setLevelTitle(currentTitle);
    setNextMilestoneXP(nextXP);

    // Auto-unlock skills depending on XP thresholds
    const autoUnlocked = ["prompt-1"];
    if (xp >= 200) autoUnlocked.push("ai-tools");
    if (xp >= 400) autoUnlocked.push("python-base");
    if (xp >= 800) autoUnlocked.push("api-integrate");
    if (xp >= 1600) autoUnlocked.push("neural-nets");
    if (xp >= 3000) autoUnlocked.push("agent-collab");
    setUnlockedSkillIds(autoUnlocked);

  }, [xp]);

  // Increment XP Helper (with visual satisfaction)
  const addXP = (amount: number, message: string) => {
    setXp(p => p + amount);
    // Add brief alert simulation in visual logs
    const actionLogs = document.getElementById("classroom-logs");
    if (actionLogs) {
      const line = document.createElement("div");
      line.className = "text-[10px] text-brand-blue font-mono animate-fadeIn";
      line.innerText = `+${amount} XP: ${message}`;
      actionLogs.prepend(line);
      // prune old lines
      if (actionLogs.children.length > 5) {
        actionLogs.removeChild(actionLogs.lastChild!);
      }
    }
  };

  const handleCompleteMission = (missionId: string, xlReward: number) => {
    setMissions(prev => 
      prev.map(m => m.id === missionId ? { ...m, status: "completed" as const } : m)
    );
    addXP(xlReward, "Mission Completed");
  };

  const triggerChatSubmit = async (customText?: string) => {
    const text = (customText || chatInput).trim();
    if (!text) return;

    if (!customText) setChatInput("");
    
    setChatMessages(prev => [...prev, { sender: "user", text }]);
    setIsAiLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, previousMessages: chatMessages })
      });
      const data = await res.json();
      if (res.ok) {
        setChatMessages(prev => [...prev, { sender: "buddy", text: data.text }]);
      } else {
        throw new Error(data.error);
      }
    } catch {
      // Offline / Key-less fallback simulator content
      setTimeout(() => {
        setChatMessages(prev => [...prev, {
          sender: "buddy",
          text: `Awesome query! In our ${selectedSkillNode?.name || "AI"} courseware, we analyze parameters like zero-shot prompting to solve that. Earn more XP to explore the neural engine!`
        }]);
      }, 800);
    } finally {
      setIsAiLoading(false);
    }
  };

  // Badge list calculating triggered accomplishments based on XP levels
  const verifiedEarnedBadges = ACHIEVEMENT_BADGES.map((badge) => {
    let earned = false;
    if (badge.id === "first-mission" && xp > baseXP) earned = true;
    if (badge.id === "speed-coder" && completedLessonIds.length > 0) earned = true;
    if (badge.id === "streak-master" && streak >= 7) earned = true;
    if (badge.id === "ai-explorer" && xp >= 500) earned = true;
    if (badge.id === "ai-builder" && xp >= 1500) earned = true;
    if (badge.id === "ai-innovator" && xp >= 5000) earned = true;
    if (badge.id === "project-pro" && xp >= 1000) earned = true; // default earned for Level 2/3
    
    return { ...badge, earned };
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Dynamic Cockpit Header & XP Tracker (LHS Column) */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Profile Card */}
        <div className="bg-[#0D153E] border border-brand-purple/20 p-5 rounded-2xl space-y-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-full bg-brand-purple/20 border-2 border-brand-blue flex items-center justify-center text-white text-xl font-bold font-display">
                SB
              </div>
              <span className="absolute -bottom-1 -right-1 bg-brand-green/80 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-full border border-brand-navy">
                ONLINE
              </span>
            </div>
            <div>
              <div className="text-white font-bold font-display text-base">SparkBuddy Student</div>
              <div className="text-[11px] text-brand-orange font-semibold uppercase tracking-wider flex items-center gap-1 mt-0.5">
                <Trophy className="w-3 h-3" /> {levelTitle}
              </div>
            </div>
          </div>

          {/* XP Bar (Phase 3 P0 / XP points system) */}
          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between font-mono">
              <span className="text-brand-gray">CURRENT TOTAL XP:</span>
              <span className="text-white font-bold">{xp} / {nextMilestoneXP} XP</span>
            </div>
            <div className="h-2 w-full bg-brand-navy rounded-full overflow-hidden border border-brand-purple/10">
              <div
                className="h-full bg-gradient-to-r from-brand-blue to-brand-purple transition-all duration-500 rounded-full"
                style={{ width: `${Math.min(100, (xp / nextMilestoneXP) * 100)}%` }}
              ></div>
            </div>
            <div className="text-[10px] text-brand-gray text-right flex justify-between pt-0.5">
              <span>Class 6-12 Courseware</span>
              <span>{Math.max(0, nextMilestoneXP - xp)} XP to next unlocked title</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-center pt-2">
            <div className="p-3 bg-brand-navy/60 rounded-xl border border-brand-purple/10">
              <div className="text-lg font-bold font-mono text-brand-orange flex items-center justify-center gap-1">
                <Flame className="w-4 h-4 text-brand-orange fill-brand-orange/10" /> {streak}
              </div>
              <span className="text-[10px] text-brand-gray uppercase tracking-wider block mt-1">Day Streak</span>
            </div>
            <div className="p-3 bg-brand-navy/60 rounded-xl border border-brand-purple/10">
              <div className="text-lg font-bold font-mono text-brand-blue">
                {verifiedEarnedBadges.filter(b => b.earned).length}
              </div>
              <span className="text-[10px] text-brand-gray uppercase tracking-wider block mt-1">Badges Unlocks</span>
            </div>
          </div>

          {/* Quick simulator triggers */}
          <div className="border-t border-brand-purple/10 pt-3 flex flex-wrap gap-1.5">
            <button
              onClick={() => addXP(50, "Attended simulated live module webinar")}
              className="px-2 py-1 bg-brand-purple/20 text-brand-blue rounded-md text-[10px] hover:border hover:border-brand-blue tracking-wide cursor-pointer"
            >
              +50 XP (Simulate Live Class)
            </button>
            <button
              onClick={() => { setStreak(s => s + 4); addXP(150, "7-day consecutive streak bonus unlocked!"); }}
              className="px-2 py-1 bg-brand-orange/20 text-brand-orange rounded-md text-[10px] hover:border hover:border-brand-orange tracking-wide cursor-pointer"
            >
              +150 XP (Simulate 7D Streak)
            </button>
          </div>
        </div>

        {/* Real-time Classroom Simulation Live Feed log */}
        <div className="bg-[#0C1236]/80 border border-brand-purple/20 p-4 rounded-xl space-y-2">
          <h4 className="text-[11px] font-mono tracking-widest text-[#7B2FFF] uppercase">Missions Performance Feed</h4>
          <div id="classroom-logs" className="space-y-1.5 min-h-[80px] max-h-[140px] overflow-y-auto">
            <div className="text-[10px] text-brand-gray font-mono">- Booted Spark X Buddy local shell engine perfectly.</div>
          </div>
        </div>

        {/* Missions Center (Section 5.4 / P0 Phase 3) */}
        <div className="bg-[#0D153E] border border-brand-purple/20 p-5 rounded-2xl space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-display font-bold text-sm text-white flex items-center gap-1.5">
              <Bookmark className="w-4 h-4 text-brand-blue" /> Interactive Daily Missions
            </h3>
            <span className="bg-brand-blue/10 text-brand-blue border border-brand-blue/30 text-[9px] font-mono px-2 py-0.5 rounded-full">
              Resets Daily
            </span>
          </div>

          <div className="space-y-3">
            {missions.map((mis) => {
              const isCompleted = mis.status === "completed" || completedLessonIds.includes(mis.id);
              return (
                <div key={mis.id} className="p-3 bg-[#0A0F2E] border border-brand-purple/10 rounded-xl space-y-2 text-xs">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <span className="text-[9.5px] font-mono font-bold text-brand-orange uppercase block tracking-wider">
                        {mis.type} challenge
                      </span>
                      <h4 className="font-semibold text-white mt-0.5">{mis.title}</h4>
                    </div>
                    <span className="text-brand-green font-mono font-semibold">+{mis.xpReward} XP</span>
                  </div>
                  <p className="text-[10.5px] text-brand-gray leading-relaxed">{mis.description}</p>
                  
                  <div className="flex justify-between items-center pt-2 border-t border-brand-purple/5">
                    <span className="text-[9px] text-[#7B2FFF] font-mono">DUE: {mis.dueAt}</span>
                    <button
                      onClick={() => handleCompleteMission(mis.id, mis.xpReward)}
                      disabled={isCompleted}
                      className={`px-2 py-1 rounded text-[9.5px] font-semibold tracking-wide ${
                        isCompleted
                          ? "bg-brand-green/20 text-brand-green border border-brand-green/35 text-center cursor-not-allowed"
                          : "bg-brand-blue text-brand-navy hover:scale-103 transition"
                      }`}
                    >
                      {isCompleted ? "Completed ✓" : "Mark Complete"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Primary Workspace with Navigation Tabs (RHS Column) */}
      <div className="lg:col-span-8 space-y-6">
        
        {/* Navigation Rail */}
        <div className="bg-[#0C1236]/90 border border-brand-purple/35 rounded-xl p-1.5 flex gap-2 overflow-x-auto text-xs font-semibold">
          {[
            { id: "skills", label: "Skills Map & Modules", icon: Network },
            { id: "career", label: "Career Path Visualizer", icon: Briefcase },
            { id: "leaderboard", label: "Leaderboards", icon: Trophy },
            { id: "chatbot", label: "Chat as Buddy (AI Tutor)", icon: Terminal }
          ].map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  if (tab.id === "skills" && !selectedSkillNode) {
                    setSelectedSkillNode(SKILL_TREE_NODES[0]);
                  }
                }}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-brand-blue text-brand-navy font-bold shadow-glow-blue"
                    : "text-zinc-300 hover:bg-brand-navy hover:text-white"
                }`}
              >
                <IconComponent className="w-3.5 h-3.5" /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content 1: SKILL TREE GRAPH (Section 5.2 / P1 Phase 4) */}
        {activeTab === "skills" && (
          <div className="space-y-6">
            <div className="bg-[#0D153E] border border-brand-purple/20 rounded-2xl p-6">
              <h3 className="font-display font-bold text-[#FFFFFF] text-base mb-1">Visual Skill Map Pathway</h3>
              <p className="text-xs text-brand-gray mb-6 leading-relaxed">
                Unlock prerequisite-gated skills progressively. Earn XP by completing standard interactive modules or by testing code modules with Buddy.
              </p>

              {/* Interactive nodes renderer with dynamic state checking */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {SKILL_TREE_NODES.map((node) => {
                  const Icon = ICON_MAP[node.icon] || Cpu;
                  const isUnlocked = unlockedSkillIds.includes(node.id);
                  const isSelected = selectedSkillNode?.id === node.id;
                  
                  return (
                    <button
                      key={node.id}
                      onClick={() => setSelectedSkillNode(node)}
                      className={`text-left p-4 rounded-xl border transition-all text-xs relative ${
                        isSelected
                          ? "border-brand-blue bg-brand-navy/80 shadow-glow-blue ring-1 ring-brand-blue"
                          : isUnlocked
                            ? "border-brand-purple/30 bg-brand-navy/40 text-white hover:border-brand-blue"
                            : "border-brand-purple/10 bg-brand-navy/20 text-brand-gray/60 opacity-60 cursor-not-allowed"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg border ${
                          isUnlocked ? "bg-brand-purple/20 text-brand-blue border-brand-purple/35" : "bg-zinc-800 text-zinc-500"
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-[9px] font-mono text-zinc-400 block font-semibold">LEVEL {node.level}</span>
                          <h4 className="font-bold text-white mt-0.5 max-w-[130px] truncate">{node.name}</h4>
                        </div>
                      </div>

                      <div className="flex justify-between items-center mt-4 pt-2.5 border-t border-brand-purple/10 text-[10px]">
                        <span className="font-mono text-brand-orange">{node.xpRequired} XP Locked</span>
                        <span className={`font-mono ${isUnlocked ? "text-brand-green font-bold" : "text-brand-gray"}`}>
                          {isUnlocked ? "Unlocked" : "Locked"}
                        </span>
                      </div>
                      
                      {/* Connection lines visual helpers */}
                      {isSelected && (
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-blue animate-pulse"></span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Skill description drawer */}
              {selectedSkillNode && (
                <div className="mt-6 p-5 bg-[#0A0F2E] rounded-xl border border-brand-purple/20 space-y-4 animate-fadeIn">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono text-brand-blue font-bold uppercase tracking-wider block">LEARNING MODULE DETAILS</span>
                      <h4 className="font-display font-medium text-lg text-white mt-0.5">{selectedSkillNode.name}</h4>
                    </div>
                    <span className="bg-[#7B2FFF]/20 text-brand-blue border border-[#7B2FFF]/30 text-[10px] font-mono px-2.5 py-1 rounded">
                      REQUIRES {selectedSkillNode.xpRequired} XP
                    </span>
                  </div>

                  <p className="text-xs text-brand-gray leading-relaxed">{selectedSkillNode.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
                    <div className="bg-brand-navy p-3 rounded-lg border border-brand-purple/10">
                      <span className="text-brand-gray block text-[9.5px] uppercase font-mono tracking-wider">CORE COMPREHENDED CONCEPT</span>
                      <span className="text-white font-medium mt-1 block">{selectedSkillNode.learnedConcept}</span>
                    </div>
                    <div className="bg-brand-navy p-3 rounded-lg border border-brand-purple/10">
                      <span className="text-brand-gray block text-[9.5px] uppercase font-mono tracking-wider">CORRESPONDING CAPSTONE PROJECT</span>
                      <span className="text-brand-orange font-mono font-medium mt-1 block">{selectedSkillNode.relatedProjectName}</span>
                    </div>
                  </div>

                  {/* Simulate a short interactive module quiz */}
                  <div className="border-t border-brand-purple/10 pt-4 space-y-3">
                    <div className="text-xs font-semibold text-white">🔥 Test Concepts to Earn +30 XP Immediately:</div>
                    <div className="p-3 bg-brand-navy/60 rounded-lg border border-brand-purple/15 text-xs text-zinc-300">
                      "Which of the following describes Few-Shot Prompt design?"
                    </div>
                    <div className="flex flex-wrap gap-2 text-[10.5px]">
                      <button
                        onClick={() => {
                          alert("Excellent! +30 XP has been added to your profile card.");
                          addXP(30, "Passed basic interactive module quiz on " + selectedSkillNode.name);
                        }}
                        className="px-3 py-1.5 bg-[#0C1236] border border-brand-purple/30 hover:border-brand-blue rounded text-white text-left transition"
                      >
                        A) Giving the AI assistant 2-3 structured examples of desired input/output first.
                      </button>
                      <button
                        onClick={() => alert("Incorrect. Zero-shot involves giving no output formatting examples. Try again!")}
                        className="px-3 py-1.5 bg-[#0C1236] border border-brand-purple/30 hover:border-red-500 rounded text-white text-left transition"
                      >
                        B) Letting the model run over 100 times in a recursive task queue.
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Badges cupboard (P0 Phase 3 / Section 5.3) */}
            <div className="bg-[#0D153E] border border-brand-purple/20 rounded-2xl p-6">
              <h3 className="font-display font-bold text-white text-base mb-1">Your Earned Achievement Badges Shelf</h3>
              <p className="text-xs text-brand-gray mb-6">Earn badges by completing challenges, leveling up, or maintaining daily streaks.</p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {verifiedEarnedBadges.map((badge) => {
                  return (
                    <div
                      key={badge.id}
                      className={`p-4 rounded-xl border text-center space-y-3 transition duration-200 ${
                        badge.earned
                          ? `${badge.visualStyle} border-brand-blue/50 transform scale-[1.01]`
                          : "border-brand-purple/5 bg-brand-navy/20 opacity-40 text-zinc-600"
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full bg-brand-navy/40 flex items-center justify-center mx-auto border border-brand-purple/10">
                        <Award className={`w-5 h-5 ${badge.earned ? "text-brand-orange" : "text-zinc-500"}`} />
                      </div>
                      <div>
                        <h4 className={`text-xs font-bold leading-snug ${badge.earned ? "text-white" : "text-zinc-500"}`}>{badge.name}</h4>
                        <span className="text-[9px] font-mono block text-brand-gray mt-1 leading-normal">{badge.description}</span>
                      </div>
                      {badge.earned && (
                        <span className="inline-block bg-brand-green/20 text-brand-green border border-brand-green/25 text-[8.5px] font-mono px-1.5 py-0.5 rounded">
                          Unlocked (+{badge.xpValue} XP)
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Tab Content 2: CAREER VISUALIZER (Section 5.6 / P1 Phase 4) */}
        {activeTab === "career" && (
          <div className="bg-[#0D153E] border border-brand-purple/20 rounded-2xl p-6 space-y-6">
            <div>
              <h3 className="font-display font-semibold text-white text-base">Interactive AI Career Path Map</h3>
              <p className="text-xs text-brand-gray">Where can AI skills take you? Select a career cluster below to trace real-world salary ranges & requirements.</p>
            </div>

            <div className="space-y-4">
              {CAREER_PATHWAYS.map((path) => {
                const isLocked = xp < path.xpNeeded;
                
                return (
                  <div
                    key={path.id}
                    className={`p-5 rounded-xl border transition-all duration-300 relative ${
                      isLocked
                        ? "border-brand-purple/5 bg-brand-navy/40 opacity-70"
                        : "border-brand-purple/20 bg-brand-navy/80"
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div>
                        <span className="text-[9.5px] font-mono text-zinc-400 uppercase tracking-wider block">RECOMMENDED CLUSTER</span>
                        <h4 className="font-display font-medium text-base text-white mt-0.5">{path.title}</h4>
                        <span className="text-xs text-brand-orange font-mono font-medium block mt-1">{path.salaryRange}</span>
                      </div>

                      <div className="text-right">
                        {isLocked ? (
                          <span className="inline-block bg-brand-orange/10 border border-brand-orange/20 text-brand-orange text-[10px] font-mono px-3 py-1 rounded">
                            Requires {path.xpNeeded} XP ({Math.max(0, path.xpNeeded - xp)} XP Remaining)
                          </span>
                        ) : (
                          <span className="inline-block bg-brand-green/15 border border-brand-green text-brand-green text-[10px] font-mono px-3 py-1 rounded">
                            Unlocked ✓ Ready for Placement
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-brand-purple/10 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-[9.5px] font-mono text-brand-gray uppercase tracking-wider block">Skills Required (Skill Tree)</span>
                        <div className="flex flex-wrap gap-1 mt-1.5">
                          {path.skillsRequired.map((skill, i) => (
                            <span key={i} className="bg-brand-navy/70 text-zinc-300 border border-brand-purple/5 px-2 py-0.5 rounded text-[9.5px] font-mono">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="text-[9.5px] font-mono text-brand-gray uppercase tracking-wider block">Elite Training Centers</span>
                        <span className="text-white font-medium mt-1.5 block">{path.colleges}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab Content 3: LEADERBOARD SYSTEM (Section 5.5 / P1 Phase 3) */}
        {activeTab === "leaderboard" && (
          <div className="bg-[#0D153E] border border-brand-purple/20 rounded-2xl p-6 space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
              <div>
                <h3 className="font-display font-semibold text-white text-base">Gamification Leaderboard</h3>
                <p className="text-xs text-brand-gray">Refreshes in real-time. Join the Monthly Spark Cup challenge of 1,200+ students!</p>
              </div>
              <div className="flex gap-1 bg-[#0A0F2E] p-1 rounded-lg border border-brand-purple/10 text-[10.5px]">
                <span className="bg-brand-blue text-brand-navy px-2.5 py-1 rounded font-bold">Individual</span>
                <span className="text-brand-gray px-2.5 py-1 rounded">School Battle</span>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-brand-purple/10 bg-brand-navy/60">
              <table className="w-full text-left text-xs whitespace-nowrap">
                <thead className="bg-[#0A0F2E] text-[10px] font-mono text-brand-gray uppercase tracking-widest border-b border-brand-purple/20">
                  <tr>
                    <th className="p-3 pl-4">Rank Indicator</th>
                    <th className="p-3">Full Student Name</th>
                    <th className="p-3">Partner School</th>
                    <th className="p-3">Total XP Score</th>
                    <th className="p-3">Earned Level Badge</th>
                    <th className="p-3 text-right pr-4">Active Streak</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-purple/5 text-zinc-300">
                  {/* Insert user live if high enough */}
                  <tr className="bg-brand-blue/10 font-bold border-y border-brand-blue/30">
                    <td className="p-3 pl-4 text-brand-blue">#YOU</td>
                    <td className="p-3 text-white">SparkBuddy Simulator</td>
                    <td className="p-3">Independent Sandbox Student</td>
                    <td className="p-3 text-brand-orange">{xp} XP</td>
                    <td className="p-3">{levelTitle}</td>
                    <td className="p-3 text-right pr-4 text-brand-orange">🔥 {streak} Days</td>
                  </tr>

                  {/* Standard top records */}
                  {MOCK_LEADERBOARD.map((usr) => (
                    <tr key={usr.rank}>
                      <td className="p-3 pl-4 font-mono font-medium">#{usr.rank}</td>
                      <td className="p-3 text-white font-medium">{usr.name}</td>
                      <td className="p-3">{usr.school}</td>
                      <td className="p-3 font-mono text-brand-green">{usr.xp} XP</td>
                      <td className="p-3">{usr.badge}</td>
                      <td className="p-3 text-right pr-4 font-mono">🔥 {usr.streak} days</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab Content 4: BUDDY CHAT INTERACTIVE AI INSIGHTS WIDGET */}
        {activeTab === "chatbot" && (
          <div className="bg-[#0D153E] border border-brand-purple/20 rounded-2xl p-6 flex flex-col h-[520px] justify-between">
            
            {/* Header */}
            <div className="border-b border-brand-purple/10 pb-3 flex justify-between items-center bg-[#0d153e]/80">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-brand-orange/20 text-brand-orange border border-brand-orange/40 flex items-center justify-center font-bold">
                  B
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    Buddy (AI Academic Coach) <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse"></span>
                  </h4>
                  <p className="text-[10px] text-brand-gray">Powered by Gemini 3.5-Flash Server Framework</p>
                </div>
              </div>
              <button
                onClick={() => setChatMessages([{ sender: "buddy", text: "How else can I assist your coding journey, spark buddy? 🚀" }])}
                className="text-[10px] text-brand-gray hover:text-white"
              >
                Clear History
              </button>
            </div>

            {/* Messages Pane */}
            <div className="flex-1 overflow-y-auto py-4 space-y-3 px-1">
              {chatMessages.map((msg, i) => {
                const isBuddy = msg.sender === "buddy";
                return (
                  <div
                    key={i}
                    className={`flex items-start gap-2 max-w-[85%] ${
                      isBuddy ? "" : "ml-auto flex-row-reverse"
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0 mt-1 ${
                      isBuddy ? "bg-brand-orange text-white" : "bg-brand-blue text-brand-navy"
                    }`}>
                      {isBuddy ? "🤖" : "U"}
                    </div>
                    <div className={`p-3 rounded-2xl text-[11px] leading-relaxed block ${
                      isBuddy
                        ? "bg-[#0A0F2E] border border-brand-purple/10 text-zinc-100 rounded-tl-none whitespace-pre-wrap"
                        : "bg-brand-purple text-white rounded-tr-none"
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                );
              })}
              {isAiLoading && (
                <div className="flex items-center gap-2 text-[10px] text-brand-blue font-mono">
                  <span className="animate-spin text-sm">⌛</span> Buddy is analyzing neural loops...
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Helper suggestions */}
            <div className="py-2.5 border-t border-brand-purple/10 space-y-1.5 bg-[#0d153e]/80">
              <span className="text-[9px] font-mono text-zinc-400 block tracking-wider uppercase">TUTOR QUICK TOPIC TRIGGERS</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { text: "What is Zero-shot prompt design?", q: "Explain modern zero-shot prompt formulation in simplicity, and how it differs from giving multiple examples as few-shot?" },
                  { text: "How to initialize Gemini in Python?", q: "Show me a clean 4-line Python code snippet using the modern @google/genai SDK on the server side to generate a response from 'gemini-3.5-flash'." },
                  { text: "Explain Artificial Neural Networks", q: "Can you briefly explain what weights and bias parameters mean in artificial neural networks for high schoolers?" }
                ].map((suggest, i) => (
                  <button
                    key={i}
                    onClick={() => triggerChatSubmit(suggest.q)}
                    className="px-2 py-1 bg-brand-navy hover:bg-brand-purple/20 text-brand-blue rounded-md border border-brand-purple/25 text-[9.5px] text-left transition text-ellipsis overflow-hidden font-mono"
                  >
                    {suggest.text}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Bar */}
            <form
              onSubmit={(e) => { e.preventDefault(); triggerChatSubmit(); }}
              className="flex gap-2 bg-brand-navy/60 border border-brand-purple/20 p-1 rounded-xl"
            >
              <input
                type="text"
                placeholder="Ask Buddy any question about generative models or coding logic..."
                className="flex-1 bg-transparent text-white border-none py-2 px-3 text-xs outline-none focus:ring-0"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
              />
              <button
                type="submit"
                disabled={isAiLoading}
                className="bg-brand-blue text-[#0A0F2E] p-2 rounded-lg hover:scale-102 hover:shadow-glow-blue transition cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 block" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
