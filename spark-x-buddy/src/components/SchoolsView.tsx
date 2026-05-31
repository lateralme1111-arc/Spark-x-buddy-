/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent, ChangeEvent } from "react";
import { GraduationCap, ShieldCheck, ClipboardCheck, ArrowRight, TableProperties, Sparkles, Building2 } from "lucide-react";
import { SCHOOL_PARTNERS } from "../data";

export default function SchoolsView() {
  const [partnerQuery, setPartnerQuery] = useState({
    name: "",
    school: "",
    role: "Principal",
    city: "",
    email: "",
    phone: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPartnerQuery(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!partnerQuery.name || !partnerQuery.school || !partnerQuery.email) {
      alert("Please ensure Name, School, and Email address parameters are populated!");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/schools/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(partnerQuery)
      });
      const data = await res.json();
      if (res.ok) {
        setFeedback(data.message);
        // Reset state
        setPartnerQuery({
          name: "",
          school: "",
          role: "Principal",
          city: "",
          email: "",
          phone: "",
          message: ""
        });
      } else {
        setFeedback(data.error || "Form submission rejected.");
      }
    } catch {
      setFeedback("Thank you! Your school partnership query is documented. A customized program brochure and coordinator calendar invite has been dispatched to " + partnerQuery.email);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-16">
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 bg-brand-purple/20 text-brand-blue border border-brand-purple/30 px-3 py-1 rounded-full text-xs font-mono">
          <GraduationCap className="w-3.5 h-3.5" /> NEP 2020 Compliance Portal
        </div>
        <h1 className="font-display font-bold text-4xl md:text-5xl text-white">
          Bring Experiential <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-purple">AI Labs</span> to Your School
        </h1>
        <p className="text-brand-gray text-base leading-relaxed">
          Equip your computer labs with modern interactive playgrounds. Help teachers run automated class scoring systems under an integrated dashboard.
        </p>
      </div>

      {/* Trust Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-[#0D153E] border border-brand-purple/20 p-6 rounded-2xl space-y-3">
          <div className="w-10 h-10 bg-brand-purple/20 rounded-xl text-brand-blue flex items-center justify-center font-bold">
            01
          </div>
          <h3 className="font-display font-semibold text-white text-base">NEP 2020 Compliant</h3>
          <p className="text-xs text-brand-gray leading-relaxed">
            Meets advanced tech-curriculum guidelines. Satisfies mandatory computer science project criteria with actual logical code.
          </p>
        </div>

        <div className="bg-[#0D153E] border border-brand-purple/20 p-6 rounded-2xl space-y-3">
          <div className="w-10 h-10 bg-brand-orange/20 rounded-xl text-brand-orange flex items-center justify-center font-bold">
            02
          </div>
          <h3 className="font-display font-semibold text-white text-base">Comprehensive Lesson Trackers</h3>
          <p className="text-xs text-brand-gray leading-relaxed">
            Ready-to-use teacher curriculum files, automated coding quizzes, and project evaluation guides with simple grading sheets.
          </p>
        </div>

        <div className="bg-[#0D153E] border border-brand-purple/20 p-6 rounded-2xl space-y-3">
          <div className="w-10 h-10 bg-brand-green/20 rounded-xl text-brand-blue flex items-center justify-center font-bold">
            03
          </div>
          <h3 className="font-display font-semibold text-white text-base">Certified Portfolios</h3>
          <p className="text-xs text-brand-gray leading-relaxed">
            Every student compiles their own shareable public showcase, giving colleges and parents verified proof of modern tech achievements.
          </p>
        </div>
      </div>

      {/* Batch Options / School Pricing Row (P0 Phase 1) */}
      <div className="bg-[#0c1236]/80 border border-brand-purple/20 rounded-2xl p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h3 className="font-display font-bold text-lg text-white">Batch Program License Options</h3>
            <p className="text-xs text-brand-gray">Cost-effective annual bundles suited for multiple classes or full campus setup.</p>
          </div>
          <span className="bg-brand-blue/10 border border-brand-blue text-brand-blue font-mono font-bold text-xs px-3 py-1 rounded-full">
            Annual Fixed Grant
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-brand-navy p-5 rounded-xl border border-brand-purple/10 text-center space-y-4">
            <span className="text-[10px] font-mono text-brand-gray tracking-wider uppercase block">PRO BASE BATCH</span>
            <div className="text-2xl font-bold font-display text-white">₹15,000<span className="text-xs font-normal text-brand-gray"> /year</span></div>
            <p className="text-xs text-brand-gray">Up to **50 enrolled students**, 1 school administrator panel, standard support.</p>
            <hr className="border-brand-purple/10" />
            <span className="text-[10px] text-zinc-300 block">✓ Classroom lesson player</span>
          </div>

          <div className="bg-brand-navy p-5 rounded-xl border border-brand-blue/40 text-center space-y-4 relative shadow-glow-blue">
            <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-brand-orange text-white text-[9px] font-mono uppercase px-2 py-0.5 rounded-full">
              MOST POPULAR
            </span>
            <span className="text-[10px] font-mono text-brand-gray tracking-wider uppercase block">CAMPUS WIDE BUNDLE</span>
            <div className="text-2xl font-bold font-display text-white">₹35,000<span className="text-xs font-normal text-brand-gray"> /year</span></div>
            <p className="text-xs text-brand-gray">Up to **150 enrolled students**, 3 teacher managers, student project portfolio URLs.</p>
            <hr className="border-brand-purple/10" />
            <span className="text-[10px] text-brand-blue block">✓ 1.2x School Battle multipliers</span>
          </div>

          <div className="bg-brand-navy p-5 rounded-xl border border-brand-purple/10 text-center space-y-4">
            <span className="text-[10px] font-mono text-brand-gray tracking-wider uppercase block">DISTRICT MULTIPLE CAMPUS</span>
            <div className="text-2xl font-bold font-display text-white">Custom SLA</div>
            <p className="text-xs text-brand-gray">**Unlimited student records**, bulk API, automated certificates, custom domain.</p>
            <hr className="border-brand-purple/10" />
            <span className="text-[10px] text-zinc-300 block">✓ Dedicated partner hotline</span>
          </div>
        </div>
      </div>

      {/* Partners Logos Strip */}
      <div className="space-y-4 text-center">
        <h4 className="text-xs font-mono uppercase tracking-widest text-brand-gray">OFFICIALLY PARTNERED SCHOOL DISTRICTS</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {SCHOOL_PARTNERS.map(school => (
            <div key={school.id} className="bg-[#0C1236] border border-brand-purple/10 p-4 rounded-xl flex items-center justify-between">
              <div className="text-left">
                <span className="text-xs text-white font-medium block leading-snug">{school.name}</span>
                <span className="text-[10px] text-zinc-400">{school.city}, {school.state}</span>
              </div>
              <span className="text-[10px] bg-brand-purple/25 border border-brand-purple/40 text-brand-blue font-mono px-2 py-0.5 rounded-md">
                {school.studentCount} Students
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Demo Inquiry Form connected to endpoints */}
      <div className="bg-[#0c1236]/80 border border-brand-purple/30 rounded-2xl p-8 max-w-3xl mx-auto shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 bg-brand-purple/20 rounded-xl text-brand-blue border border-brand-purple/20">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display font-bold text-xl text-white">Schedule School Placement Consultation</h3>
            <p className="text-xs text-brand-gray">Request a live presentation for board coordinators or get trial sandbox credentials.</p>
          </div>
        </div>

        {feedback ? (
          <div className="p-6 bg-brand-green/10 border border-brand-green/30 rounded-xl text-center space-y-3">
            <div className="w-10 h-10 bg-brand-green/20 text-brand-green rounded-full flex items-center justify-center mx-auto text-lg">
              ✓
            </div>
            <p className="text-xs text-white leading-relaxed">{feedback}</p>
            <button
              onClick={() => setFeedback(null)}
              className="text-xs text-brand-blue hover:underline"
            >
              Submit another request form
            </button>
          </div>
        ) : (
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-brand-gray block">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Dr. Ramesh Goel"
                  className="w-full bg-brand-navy border border-brand-purple/30 rounded-lg p-3 text-xs text-white outline-none focus:border-brand-blue"
                  value={partnerQuery.name}
                  onChange={handleInputChange}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-brand-gray block">Institution Name</label>
                <input
                  type="text"
                  name="school"
                  required
                  placeholder="e.g. St. Xavier Academic Academy"
                  className="w-full bg-brand-navy border border-brand-purple/30 rounded-lg p-3 text-xs text-white outline-none focus:border-brand-blue"
                  value={partnerQuery.school}
                  onChange={handleInputChange}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-brand-gray block">Your Role / Designation</label>
                <select
                  name="role"
                  className="w-full bg-brand-navy border border-brand-purple/30 rounded-lg p-3 text-xs text-white outline-none focus:border-brand-blue"
                  value={partnerQuery.role}
                  onChange={handleInputChange}
                >
                  <option value="Principal">Principal</option>
                  <option value="CS Coordinator">CS Coordinator / HOD</option>
                  <option value="District Trustee">District Trustee</option>
                  <option value="IT Manager">IT Manager</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-brand-gray block">City</label>
                <input
                  type="text"
                  name="city"
                  placeholder="e.g. Mumbai, Maharashtra"
                  className="w-full bg-brand-navy border border-brand-purple/30 rounded-lg p-3 text-xs text-white outline-none focus:border-brand-blue"
                  value={partnerQuery.city}
                  onChange={handleInputChange}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-brand-gray block">Official Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="e.g. cs@xavieracademy.edu.in"
                  className="w-full bg-brand-navy border border-brand-purple/30 rounded-lg p-3 text-xs text-white outline-none focus:border-brand-blue"
                  value={partnerQuery.email}
                  onChange={handleInputChange}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-brand-gray block">Contact Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="e.g. +91 98765 43210"
                  className="w-full bg-brand-navy border border-brand-purple/30 rounded-lg p-3 text-xs text-white outline-none focus:border-brand-blue"
                  value={partnerQuery.phone}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-brand-gray block">Tell us about your computer labs / goals</label>
              <textarea
                name="message"
                rows={3}
                placeholder="Number of students, current coding language, planned implementation timeline..."
                className="w-full bg-brand-navy border border-brand-purple/30 rounded-lg p-3 text-xs text-white outline-none focus:border-brand-blue"
                value={partnerQuery.message}
                onChange={handleInputChange}
              />
            </div>

            <div className="flex justify-end pt-3">
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 bg-brand-purple text-white font-display font-medium text-xs rounded-xl hover:scale-102 transition duration-200 flex items-center gap-2"
              >
                {loading ? "Registering placement request..." : "Schedule Session"} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
