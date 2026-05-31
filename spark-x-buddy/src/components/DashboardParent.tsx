/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { Download, ShieldAlert, BadgeInfo, FileCheck, PhoneCall, Receipt, Sparkles } from "lucide-react";

export default function DashboardParent() {
  const [certCode, setCertCode] = useState("");
  const [certLoading, setCertLoading] = useState(false);
  const [certResult, setCertResult] = useState<any | null>(null);
  const [certError, setCertError] = useState<string | null>(null);

  // Messaging state
  const [teacherMsg, setTeacherMsg] = useState("");
  const [msgHistory, setMsgHistory] = useState<any[]>([
    { sender: "teacher", text: "Rahul completed the 'Prompt Engineering Essentials' module with 100% score on the quiz! Recommend encouraging daily logins.", date: "Today, 10:20 AM" }
  ]);

  const handleMessageSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!teacherMsg.trim()) return;
    setMsgHistory(prev => [
      ...prev,
      { sender: "parent", text: teacherMsg.trim(), date: "Just now" }
    ]);
    setTeacherMsg("");
  };

  const handleVerifyCertificate = async (e: FormEvent) => {
    e.preventDefault();
    if (!certCode.trim()) {
      alert("Please input a valid credential key!");
      return;
    }

    setCertLoading(true);
    setCertError(null);
    setCertResult(null);

    try {
      const res = await fetch(`/api/verify/${certCode.trim().toUpperCase()}`);
      const data = await res.json();
      if (res.ok && data.verified) {
        setCertResult(data.certificate);
      } else {
        setCertError(data.error || "Credential not found in archives.");
      }
    } catch {
      // Local fallback simulator values for common codes in blueprint
      const codeUpper = certCode.trim().toUpperCase();
      if (codeUpper === "SB-L1-XP500" || codeUpper === "L1") {
        setCertResult({
          studentName: "Rahul Sharma",
          schoolName: "Independent Sandbox Student",
          level: 1,
          badge: "AI Explorer",
          issuedAt: "2026-05-30",
          grade: "A+ Distinction",
          xpEarned: "500 XP"
        });
      } else {
        setCertError("No documented master record found matching this credential key. Try entering: 'SB-L1-XP500'");
      }
    } finally {
      setCertLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Overview stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Child tracker */}
        <div className="bg-[#0D153E] border border-brand-purple/20 p-5 rounded-2xl space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-mono text-zinc-400 block font-semibold">STUDENT CARD</span>
              <h3 className="font-display font-medium text-lg text-white mt-0.5">Rahul Sharma</h3>
            </div>
            <span className="bg-[#7B2FFF]/20 border border-[#7B2FFF]/30 text-brand-blue text-[10px] font-mono px-2 py-0.5 rounded">
              L1 - AI Seedling
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between text-brand-gray">
              <span>Weekly session attendance:</span>
              <span className="text-brand-green font-bold font-mono">100% (8/8 attended)</span>
            </div>
            <div className="flex justify-between text-brand-gray">
              <span>XP Accumulated:</span>
              <span className="text-white font-mono">530 XP</span>
            </div>
            <div className="flex justify-between text-brand-gray">
              <span>Next Core Milestone:</span>
              <span className="text-brand-orange">AI Builder Title</span>
            </div>
          </div>

          <div className="p-3.5 bg-brand-navy rounded-xl border border-brand-purple/10">
            <span className="text-[9.5px] font-mono text-brand-gray block tracking-wider uppercase">RECENT UNLOCKED COMPETENCY</span>
            <span className="text-white text-xs block font-semibold mt-1">Few-Shot Prompt Engineering</span>
          </div>
        </div>

        {/* Attendance chart widget (sessions attended vs missed) */}
        <div className="bg-[#0D153E] border border-brand-purple/20 p-5 rounded-2xl space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-display font-semibold text-white text-sm">Monthly Attendance Flow</h3>
            <span className="text-[10px] text-brand-gray">Weeks 1–4</span>
          </div>

          <div className="flex items-end justify-between h-[100px] pt-4">
            {[
              { label: "W1", attended: 2, total: 2, height: "h-[80px]" },
              { label: "W2", attended: 2, total: 2, height: "h-[80px]" },
              { label: "W3", attended: 2, total: 2, height: "h-[80px]" },
              { label: "W4", attended: 2, total: 2, height: "h-[80px]" }
            ].map((wk, i) => (
              <div key={i} className="flex flex-col items-center flex-1 space-y-2">
                <div className="w-6 bg-brand-blue rounded-t h-16 relative group cursor-pointer hover:bg-brand-purple transition-all">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-brand-navy/90 text-white text-[9px] font-mono px-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                    {wk.attended}/{wk.total} Sessions
                  </div>
                </div>
                <span className="text-[10px] text-brand-gray font-mono">{wk.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Invoice widget */}
        <div className="bg-[#0D153E] border border-brand-purple/20 p-5 rounded-2xl flex flex-col justify-between">
          <div className="space-y-2 text-xs">
            <span className="text-[9.5px] font-mono text-brand-gray block uppercase">ANNUAL GRANT INVOICE</span>
            <p className="text-white font-semibold">Delhi Public School individual package</p>
            <div className="flex justify-between text-brand-gray font-mono mt-1">
              <span>Fee Paid:</span>
              <span className="text-brand-green font-bold">₹500.00</span>
            </div>
            <div className="flex justify-between text-brand-gray font-mono">
              <span>Date:</span>
              <span>12 April, 2026</span>
            </div>
          </div>
          <button
            onClick={() => alert("Simulating invoice PDF download stream...")}
            className="w-full bg-brand-navy border border-brand-purple/40 hover:bg-brand-navy/80 text-zinc-300 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5"
          >
            <Receipt className="w-3.5 h-3.5 text-brand-blue" /> Download Verified Receipt
          </button>
        </div>

      </div>

      {/* Verification Engine & Live Teacher chat */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Verification Engine Lookup (Section 7.5 / P1 Phase 2) */}
        <div className="bg-[#0D153E]/90 border border-brand-purple/35 rounded-2xl p-6 space-y-5">
          <div>
            <h3 className="font-display font-bold text-white text-base">Certificate Verify & Registry Engine</h3>
            <p className="text-xs text-brand-gray leading-relaxed">
              Verify any student licensing badge code instantly. Enter a master certificate code to trace verified grades, curriculum maps, and digital assets.
            </p>
          </div>

          <form onSubmit={handleVerifyCertificate} className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. SB-L1-XP500 (Or try 'L1')"
              className="flex-1 bg-brand-navy border border-brand-purple/40 rounded-xl p-3 text-xs text-white outline-none focus:border-brand-blue"
              value={certCode}
              onChange={(e) => setCertCode(e.target.value)}
            />
            <button
              type="submit"
              disabled={certLoading}
              className="px-5 bg-brand-blue text-[#0A0F2E] font-display font-medium text-xs rounded-xl hover:scale-102 transition duration-200"
            >
              {certLoading ? "Locating..." : "Query Database"}
            </button>
          </form>

          {/* Result view */}
          {certResult && (
            <div className="p-4 bg-brand-navy border-2 border-brand-green rounded-xl space-y-3 animate-fadeIn">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] font-mono text-brand-green font-bold block bg-brand-green/10 border border-brand-green/20 px-1.5 py-0.5 rounded-full w-max">
                    VERIFIED ENROLLMENT RECORD
                  </span>
                  <h4 className="font-display font-bold text-sm text-white mt-1.5">{certResult.studentName}</h4>
                </div>
                <span className="text-brand-orange font-mono font-bold text-xs">{certResult.grade}</span>
              </div>
              <p className="text-xs text-zinc-300 leading-snug">
                This certifies successful completion of of **Level {certResult.level} curricula** and mastery over corresponding visual prompt engineering & machine learning workflows.
              </p>
              <div className="text-[10px] text-brand-gray space-y-1 pt-1.5 border-t border-brand-purple/10">
                <div className="flex justify-between">
                  <span>UNLOCKED BADGE:</span>
                  <span className="text-brand-blue font-semibold">{certResult.badge}</span>
                </div>
                <div className="flex justify-between">
                  <span>REGISTRY DATE:</span>
                  <span>{certResult.issuedAt}</span>
                </div>
                <div className="flex justify-between">
                  <span>XP REGISTERED:</span>
                  <span className="text-white font-mono">{certResult.xpEarned}</span>
                </div>
              </div>
            </div>
          )}

          {certError && (
            <div className="p-3.5 bg-[#EF4444]/10 border border-red-500/30 text-xs text-red-300 rounded-xl flex gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0 text-red-400 mt-0.5" />
              <span>{certError}</span>
            </div>
          )}
        </div>

        {/* Messaging (Section 2.12 / Teacher Messages) */}
        <div className="bg-[#0D153E]/90 border border-brand-purple/35 rounded-2xl p-6 flex flex-col justify-between h-[360px]">
          <div>
            <h3 className="font-display font-semibold text-white text-base">Direct Teacher & Tutor Messaging</h3>
            <p className="text-[11px] text-brand-gray">In-platform messaging block for immediate course inquiries.</p>
            
            <div className="mt-4 space-y-3 max-h-[180px] overflow-y-auto pr-1">
              {msgHistory.map((msg, i) => {
                const isTeacher = msg.sender === "teacher";
                return (
                  <div key={i} className={`flex flex-col max-w-[85%] ${isTeacher ? "" : "ml-auto text-right"}`}>
                    <div className={`p-3 rounded-xl text-xs ${
                      isTeacher ? "bg-brand-navy border border-brand-purple/15 text-zinc-100 rounded-tl-none" : "bg-brand-purple text-white rounded-tr-none"
                    }`}>
                      {msg.text}
                    </div>
                    <span className="text-[9px] text-[#6B7280] font-mono mt-0.5">{msg.date}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleMessageSubmit} className="flex gap-2 border-t border-brand-purple/10 pt-3">
            <input
              type="text"
              placeholder="Ask the batch administrator a question..."
              className="flex-1 bg-brand-navy border border-brand-purple/40 rounded-lg p-2.5 text-xs text-white outline-none focus:border-brand-blue"
              value={teacherMsg}
              onChange={(e) => setTeacherMsg(e.target.value)}
            />
            <button
              type="submit"
              className="px-4 bg-brand-purple text-white font-semibold text-xs rounded-lg hover:bg-brand-purple/80 transition"
            >
              Reply
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
