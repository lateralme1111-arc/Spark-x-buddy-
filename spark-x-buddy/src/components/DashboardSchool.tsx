/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { Users, FileDown, CalendarClock, MessageSquareCode, Sparkles, FolderUp, RefreshCw } from "lucide-react";
import { SCHOOL_PARTNERS } from "../data";

const STUDENTS_COHORT_LIST = [
  { id: "s-1", name: "Rohan Sharma", grade: "Class 7", xp: 1980, attendance: "8/8 Sessions", project: "Smart Study Assistant", completion: "100%" },
  { id: "s-2", name: "Ananya Iyer", grade: "Class 8", xp: 2650, attendance: "8/8 Sessions", project: "Sci-Fi Comic Creator", completion: "100%" },
  { id: "s-3", name: "Ritik Sen", grade: "Class 7", xp: 410, attendance: "6/8 Sessions", project: "Interactive Story Block", completion: "75%" },
  { id: "s-4", name: "Kareena Lal", grade: "Class 6", xp: 120, attendance: "4/8 Sessions", project: "Unfinished", completion: "25%" }
];

export default function DashboardSchool() {
  const [selectedSchool, setSelectedSchool] = useState<any>(SCHOOL_PARTNERS[0]);
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryMsg, setInquiryMsg] = useState("");
  const [isSentSupport, setIsSentSupport] = useState(false);

  const handleSupportSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryMsg) return;
    setIsSentSupport(true);
    setTimeout(() => {
      setIsSentSupport(false);
      setInquiryName("");
      setInquiryMsg("");
      alert("Support message logged! Our technical specialists will coordinate via your school administrator's registered contact.");
    }, 1000);
  };

  const handleExportCSV = () => {
    alert("Compiling batch metrics to CSV: Spark_X_Buddy_DPS_Cohort_Report.csv...");
  };

  return (
    <div className="space-y-8">
      {/* Header Selector */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#0D153E] border border-brand-purple/20 p-5 rounded-2xl">
        <div>
          <span className="text-[10px] font-mono text-zinc-400 block font-semibold">INSTITUTION WORKSPACE</span>
          <h2 className="font-display font-bold text-lg text-white">Institutional Coordinator Cockpit</h2>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs text-brand-gray font-semibold font-mono">CHOOSE CAMPUS:</label>
          <select
            value={selectedSchool.id}
            onChange={(e) => {
              const matched = SCHOOL_PARTNERS.find(s => s.id === e.target.value);
              if (matched) setSelectedSchool(matched);
            }}
            className="bg-brand-navy border border-brand-purple/30 rounded-xl p-2.5 text-xs text-white outline-none focus:border-brand-blue"
          >
            {SCHOOL_PARTNERS.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Batch Overview KPI matrices */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-[#0C1236]/90 border border-brand-purple/15 p-5 rounded-xl space-y-2">
          <span className="text-[9.5px] font-mono text-brand-gray block tracking-wider uppercase">Active Enrollment Batch</span>
          <div className="text-xl font-bold font-display text-white">{selectedSchool.studentCount} Students</div>
          <span className="text-[10px] text-brand-blue font-semibold block">{selectedSchool.planType}</span>
        </div>

        <div className="bg-[#0C1236]/90 border border-brand-purple/15 p-5 rounded-xl space-y-2">
          <span className="text-[9.5px] font-mono text-brand-gray block tracking-wider uppercase">Average Cohort XP</span>
          <div className="text-xl font-bold font-display text-brand-green">{selectedSchool.avgXp} XP / student</div>
          <span className="text-[10px] text-zinc-400 font-semibold block">+12% vs national average</span>
        </div>

        <div className="bg-[#0C1236]/90 border border-brand-purple/15 p-5 rounded-xl space-y-2">
          <span className="text-[9.5px] font-mono text-brand-gray block tracking-wider uppercase">Partner Lifetime Milestones</span>
          <div className="text-xl font-bold font-display text-white">Level 1 Certs</div>
          <span className="text-[10px] text-zinc-400 block">Registered since {selectedSchool.partnerSince}</span>
        </div>

        <div className="bg-[#0C1236]/90 border border-brand-purple/15 p-5 rounded-xl space-y-2">
          <span className="text-[9.5px] font-mono text-brand-gray block tracking-wider uppercase">Completing Classes</span>
          <div className="text-xl font-bold font-display text-brand-orange">86.4% Completion</div>
          <span className="text-[10px] text-zinc-400 block">Excellent logical comprehension</span>
        </div>
      </div>

      {/* Student progress sheet & Exports */}
      <div className="bg-[#0D153E] border border-brand-purple/20 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h3 className="font-display font-semibold text-white text-base">Classroom Batch Student Directory</h3>
            <p className="text-xs text-brand-gray">Monitor individual attendance marks, active project pages, and score rankings.</p>
          </div>
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 bg-brand-navy border border-brand-purple/30 hover:border-brand-blue text-xs text-brand-blue font-semibold rounded-lg flex items-center gap-1.5"
          >
            <FileDown className="w-4 h-4" /> Export Progress Report (CSV)
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-brand-purple/10">
          <table className="w-full text-left text-xs whitespace-nowrap bg-brand-navy/60">
            <thead className="bg-[#0A0F2E] text-[10px] font-mono text-brand-gray uppercase tracking-wider border-b border-brand-purple/20">
              <tr>
                <th className="p-3 pl-4">Student Name</th>
                <th className="p-3">Grade Bracket</th>
                <th className="p-3">Accured XP Score</th>
                <th className="p-3">Lesson Attendance</th>
                <th className="p-3">Latest Showcase Title</th>
                <th className="p-3 text-right pr-4">Module Completion</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-purple/5 text-zinc-300">
              {STUDENTS_COHORT_LIST.map((student) => (
                <tr key={student.id} className="hover:bg-brand-navy/40 transition">
                  <td className="p-3 pl-4 text-white font-medium">{student.name}</td>
                  <td className="p-3 text-brand-gray font-mono">{student.grade}</td>
                  <td className="p-3 text-brand-blue font-mono font-bold">{student.xp} XP</td>
                  <td className="p-3 text-brand-green font-semibold">{student.attendance}</td>
                  <td className="p-3 truncate max-w-[150px]">{student.project}</td>
                  <td className="p-3 text-right pr-4 font-mono font-medium text-brand-orange">{student.completion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Grid: Calendars & Message Support */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Calendar schedule */}
        <div className="bg-[#0D153E] border border-brand-purple/20 rounded-2xl p-6 space-y-4">
          <h3 className="font-display font-semibold text-white text-base flex items-center gap-2">
            <CalendarClock className="w-5 h-5 text-brand-orange" /> Upcoming Live Guided Classes
          </h3>
          <p className="text-xs text-brand-gray">Automated calendar invites. Link coordinates are auto-despatched to school coordinators.</p>

          <div className="space-y-3">
            {[
              { title: "L1 Prompt Engineering Practical Lab", date: "June 2, 2026", time: "11:00 AM - 12:30 PM", instructor: "Pratibha J." },
              { title: "L2 Python logical parameters Webinar", date: "June 5, 2026", time: "2:00 PM - 3:30 PM", instructor: "Rohan Sen" },
              { title: "Level 3 neural network validation reviews", date: "June 10, 2026", time: "10:00 AM - 12:00 PM", instructor: "Dr. Raghavan" }
            ].map((ses, i) => (
              <div key={i} className="p-3.5 bg-brand-navy/60 border border-brand-purple/10 rounded-xl flex justify-between items-center text-xs">
                <div>
                  <h4 className="font-bold text-white mb-1 leading-snug">{ses.title}</h4>
                  <div className="text-[10.5px] text-brand-gray flex items-center gap-1.5 font-mono">
                    <span>{ses.date}</span>
                    <span>•</span>
                    <span>{ses.time}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-brand-blue block">Instructor:</span>
                  <span className="text-white font-medium text-[10.5px]">{ses.instructor}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Coordinator Chat support */}
        <div className="bg-[#0D153E] border border-brand-purple/20 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-white text-base flex items-center gap-2">
              <MessageSquareCode className="w-5 h-5 text-[#7B2FFF]" /> Coordinate Support Hotline
            </h3>
            <p className="text-xs text-brand-gray leading-relaxed">
              Facing issues integrating student logs or setting computer block permissions during computer classes? Log a ticket to coordinate with our systems managers instantly.
            </p>
          </div>

          <form onSubmit={handleSupportSubmit} className="space-y-3 pt-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-brand-gray block">Your Registered Email</label>
              <input
                type="email"
                required
                placeholder="coordination@school-district.edu"
                className="w-full bg-brand-navy border border-brand-purple/35 rounded-lg p-2 text-xs text-white outline-none focus:border-brand-blue"
                value={inquiryName}
                onChange={(e) => setInquiryName(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-brand-gray block">Query description</label>
              <textarea
                rows={2}
                required
                placeholder="State any student login issues, license renewal request, or lab block inquiries..."
                className="w-full bg-brand-navy border border-brand-purple/35 rounded-lg p-2 text-xs text-white outline-none focus:border-brand-blue"
                value={inquiryMsg}
                onChange={(e) => setInquiryMsg(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="w-full bg-brand-purple text-white hover:bg-brand-purple/80 text-xs py-2.5 rounded-lg font-semibold transition"
            >
              Dispatch Ticket to Spark Support
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
