/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, Sparkles, HelpCircle, ArrowRight, TableProperties, CircleCheck } from "lucide-react";
import { LEVEL_DEFAULTS } from "../data";

interface PricingViewProps {
  onNavigateToDashboard: (role: "student" | "parent" | "school", level?: number) => void;
}

export default function PricingView({ onNavigateToDashboard }: PricingViewProps) {
  return (
    <div className="space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 bg-brand-purple/20 text-brand-blue border border-brand-purple/30 px-3 py-1 rounded-full text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" /> No-Risk Development Guarantee
        </div>
        <h1 className="font-display font-bold text-4xl md:text-5xl text-white">
          Transparent, Affordable <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-purple">Academic Subscription</span>
        </h1>
        <p className="text-brand-gray text-base leading-relaxed">
          Unlock standard dashboards, real live sandbox servers, and comprehensive progress reports. No annual commitments for students.
        </p>
      </div>

      {/* Grid of Choices */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {LEVEL_DEFAULTS.map((lvl) => (
          <div
            key={lvl.level}
            className={`bg-[#0D153E] border rounded-3xl p-6 flex flex-col justify-between hover:-translate-y-1 transition duration-300 relative shadow-lg ${
              lvl.level === 3 ? "border-brand-blue shadow-glow-blue" : "border-brand-purple/20"
            }`}
          >
            {lvl.level === 3 && (
              <span className="absolute -top-3.5 right-6 bg-brand-blue text-brand-navy font-mono font-bold text-[9px] px-3 py-1 rounded-full border border-brand-navy">
                PREMIUM PATHWAY
              </span>
            )}

            <div className="space-y-6">
              <div>
                <span className="text-xs text-brand-gray uppercase font-semibold block tracking-wider font-mono">INDIVIDUAL OPTION</span>
                <h3 className="font-display font-bold text-xl text-white mt-1">{lvl.title}</h3>
                <p className="text-xs text-brand-gray mt-1">{lvl.classGrade}</p>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold font-display text-white">{lvl.price}</span>
                <span className="text-xs text-brand-gray">/ one-time fee</span>
              </div>

              <hr className="border-brand-purple/10" />

              <div className="space-y-3">
                <div className="flex gap-2.5 items-start text-xs text-gray-300">
                  <CircleCheck className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                  <span>Interactive Live Sessions: <strong className="text-white">{lvl.sessions}</strong></span>
                </div>
                <div className="flex gap-2.5 items-start text-xs text-gray-300">
                  <CircleCheck className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                  <span>Missions rewards score: <strong className="text-white">{lvl.xpReward}</strong></span>
                </div>
                <div className="flex gap-2.5 items-start text-xs text-gray-300">
                  <CircleCheck className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                  <span>Certificate Registry integration: <strong className="text-white">Yes</strong></span>
                </div>
                <div className="flex gap-2.5 items-start text-xs text-gray-300">
                  <CircleCheck className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                  <span>Parent progress tracking dashboard: <strong className="text-white">Included</strong></span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onNavigateToDashboard("student", lvl.level)}
              className={`w-full font-display font-bold py-3.5 rounded-xl text-xs mt-8 transition-all flex items-center justify-center gap-1.5 ${
                lvl.level === 3
                  ? "bg-brand-blue text-brand-navy hover:scale-[1.02]"
                  : "bg-brand-purple text-white hover:bg-brand-purple/80"
              }`}
            >
              Simulate Subscribed Account <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Trust Elements */}
      <div className="bg-[#0c1236]/80 p-6 rounded-2xl border border-brand-purple/20 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-brand-green/20 text-brand-blue border border-brand-blue/30 rounded-xl">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <h4 className="font-display font-semibold text-white text-base">7-Day No-Questions Refund Policy</h4>
            <p className="text-xs text-brand-gray leading-relaxed max-w-xl">
              Parents, try Spark X Buddy with absolute confidence. If your child is not thrilled with our interactive gamification or prompt tasks within 7 days, email us for a full back-charge, no friction.
            </p>
          </div>
        </div>
        <div className="px-4 py-2 bg-brand-navy rounded-lg border border-brand-purple/10 font-mono text-[11px] text-brand-blue text-center shrink-0">
          SECURE PAYMENTS BY <strong className="text-white">RAZORPAY</strong>
        </div>
      </div>
    </div>
  );
}
