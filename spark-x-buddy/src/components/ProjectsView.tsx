/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { Search, Heart, Eye, Award, Link, FolderGit2, Send, Check } from "lucide-react";
import { ARCHIVED_STUDENT_PROJECTS } from "../data";
import { StudentProject } from "../types";

export default function ProjectsView() {
  const [projects, setProjects] = useState<StudentProject[]>(ARCHIVED_STUDENT_PROJECTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedLevel, setSelectedLevel] = useState<number | "all">("all");

  // Project Submission Simulator
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subTitle, setSubTitle] = useState("");
  const [subDesc, setSubDesc] = useState("");
  const [subName, setSubName] = useState("");
  const [subSchool, setSubSchool] = useState("");
  const [subCategory, setSubCategory] = useState("Education");
  const [subTagString, setSubTagString] = useState("");
  const [subLevel, setSubLevel] = useState<number>(1);
  const [subSuccess, setSubSuccess] = useState(false);

  // Likes Counter
  const handleLike = (id: string) => {
    setProjects(prev =>
      prev.map(p => (p.id === id ? { ...p, likes: p.likes + 1 } : p))
    );
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!subTitle || !subDesc || !subName || !subSchool) {
      alert("Please populate all crucial text fields in the submission sheet!");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const newProj: StudentProject = {
        id: `p-new-${Date.now()}`,
        title: subTitle,
        description: subDesc,
        demoUrl: "https://sandbox-preview.sparkxbuddy.com",
        thumbnailUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&auto=format&fit=crop&q=60",
        studentName: subName,
        schoolName: subSchool,
        level: subLevel as 1 | 2 | 3,
        techTags: subTagString.split(",").map(t => t.trim()).filter(Boolean),
        category: subCategory,
        likes: 1,
        views: 12
      };

      setProjects(prev => [newProj, ...prev]);
      setIsSubmitting(false);
      setSubSuccess(true);
      // Clean up fields
      setSubTitle("");
      setSubDesc("");
      setSubName("");
      setSubSchool("");
      setSubTagString("");
    }, 1200);
  };

  // Filter Categories
  const categoriesList = ["all", "Education", "Creative Arts", "Automation", "Sustainability"];

  const filteredProjects = projects.filter(proj => {
    const matchesSearch = proj.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          proj.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          proj.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || proj.category === selectedCategory;
    const matchesLevel = selectedLevel === "all" || proj.level === selectedLevel;

    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <div className="space-y-16">
      {/* Search & Hero Container */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 bg-brand-orange/20 text-brand-orange border border-brand-orange/30 px-3 py-1 rounded-full text-xs font-mono">
          <FolderGit2 className="w-3.5 h-3.5" /> Social Proof Showcase
        </div>
        <h1 className="font-display font-bold text-4xl md:text-5xl text-white">
          See What Students Are <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-purple">Building with AI</span>
        </h1>
        <p className="text-brand-gray text-base">
          100% authenticated student projects built across all 3 levels. No cookie-cutter mock code - real visual designs and scripts.
        </p>

        {/* Search controls */}
        <div className="flex flex-col md:flex-row gap-3 pt-4 max-w-xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-4 h-4 text-brand-gray" />
            <input
              type="text"
              placeholder="Search projects, student names, schools..."
              className="w-full bg-[#0c1236]/80 text-white text-xs pl-9 pr-4 py-3 rounded-xl border border-brand-purple/20 focus:border-brand-blue outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value === "all" ? "all" : Number(e.target.value))}
            className="bg-[#0c1236]/80 text-white text-xs border border-brand-purple/20 px-3 py-3 rounded-xl outline-none focus:border-brand-blue"
          >
            <option value="all">Any Level</option>
            <option value={1}>Level 1 - Connect</option>
            <option value={2}>Level 2 - Build</option>
            <option value={3}>Level 3 - Grow</option>
          </select>
        </div>

        {/* Categories Scroller */}
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {categoriesList.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs transition border ${
                selectedCategory === cat
                  ? "bg-brand-purple/20 text-brand-blue border-brand-blue font-semibold scale-102"
                  : "bg-transparent text-brand-gray border-brand-purple/20 hover:text-white"
              }`}
            >
              {cat === "all" ? "All Sectors" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Layout of Cards */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-20 bg-brand-navy/60 max-w-md mx-auto rounded-xl border border-brand-purple/10">
          <p className="text-brand-gray text-sm font-medium">No results matched your precise filter terms.</p>
          <button
            onClick={() => { setSelectedCategory("all"); setSelectedLevel("all"); setSearchQuery(""); }}
            className="mt-3 text-brand-blue hover:underline text-xs"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className="group bg-[#0D153E] border border-brand-purple/25 rounded-2xl overflow-hidden hover:border-brand-blue/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between hover:shadow-glow-blue"
            >
              <div>
                <div className="relative aspect-video w-full overflow-hidden bg-brand-navy">
                  <img
                    referrerPolicy="no-referrer"
                    src={proj.thumbnailUrl}
                    alt={proj.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 bg-brand-navy/80 text-brand-orange text-[10px] font-mono uppercase px-2 py-0.5 rounded-md border border-brand-orange/30">
                    L{proj.level} - {proj.category}
                  </span>
                </div>

                <div className="p-4 space-y-2">
                  <h3 className="font-display font-medium text-sm text-white line-clamp-1 group-hover:text-brand-blue transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-[11.5px] text-brand-gray line-clamp-2">
                    {proj.description}
                  </p>

                  <div className="text-[10.5px] text-zinc-300 font-semibold border-t border-brand-purple/10 pt-2 mt-1">
                    By {proj.studentName}
                    <span className="block text-[9.5px] font-normal text-brand-gray mt-0.5 max-w-[200px] truncate">
                      {proj.schoolName}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 pt-0">
                <div className="flex flex-wrap gap-1 mb-3">
                  {proj.techTags.slice(0, 3).map((tag, i) => (
                    <span key={i} className="text-[9px] bg-brand-navy text-brand-blue border border-brand-purple/10 px-1.5 py-0.5 rounded-md font-mono">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs text-brand-gray pt-2 border-t border-brand-purple/10">
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleLike(proj.id)}
                      className="flex items-center gap-1 hover:text-brand-orange transition"
                      title="Promote Project"
                    >
                      <Heart className="w-3.5 h-3.5 text-brand-orange fill-brand-orange/20" /> {proj.likes}
                    </button>
                    <span className="flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" /> {proj.views}
                    </span>
                  </div>
                  <a
                    href={proj.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-brand-blue hover:underline flex items-center gap-0.5 text-[10px]"
                  >
                    Launch Demo <Link className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Simulator: Submit Your Project (Section 2.7 / Phase 2) */}
      <div className="bg-[#0c1236]/80 border border-brand-purple/30 rounded-2xl p-8 max-w-3xl mx-auto shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 bg-brand-orange/20 rounded-xl text-brand-orange border border-brand-orange/20">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display font-bold text-xl text-white">Student Submission Portal (Simulated)</h3>
            <p className="text-xs text-brand-gray">Are you currently enrolled? Showcase your custom Prompt pipeline or Python script onto the public strip.</p>
          </div>
        </div>

        {subSuccess ? (
          <div className="bg-brand-green/10 border border-brand-green/30 p-5 rounded-xl text-center space-y-3">
            <div className="w-10 h-10 bg-brand-green/20 text-brand-green rounded-full flex items-center justify-center mx-auto text-lg">
              ✓
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Submission Published Real-time!</h4>
              <p className="text-xs text-brand-gray mt-1">Your sandbox portfolio card has been integrated above. Feel free to upvote (like) your work!</p>
            </div>
            <button
              onClick={() => setSubSuccess(false)}
              className="text-xs text-brand-blue hover:underline font-medium"
            >
              Submit another project page
            </button>
          </div>
        ) : (
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-brand-gray">Project Title</label>
                <input
                  type="text"
                  placeholder="e.g. Smart Math Solver"
                  className="w-full bg-brand-navy border border-brand-purple/30 rounded-lg p-2.5 text-xs text-white outline-none focus:border-brand-blue"
                  value={subTitle}
                  onChange={(e) => setSubTitle(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-brand-gray">Student Name</label>
                <input
                  type="text"
                  placeholder="e.g. Rohan Sen"
                  className="w-full bg-brand-navy border border-brand-purple/30 rounded-lg p-2.5 text-xs text-white outline-none focus:border-brand-blue"
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-brand-gray">School Name & City</label>
                <input
                  type="text"
                  placeholder="e.g. Campion School, Mumbai"
                  className="w-full bg-brand-navy border border-brand-purple/30 rounded-lg p-2.5 text-xs text-white outline-none focus:border-brand-blue"
                  value={subSchool}
                  onChange={(e) => setSubSchool(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-brand-gray">Category</label>
                  <select
                    value={subCategory}
                    onChange={(e) => setSubCategory(e.target.value)}
                    className="w-full bg-brand-navy border border-brand-purple/30 rounded-lg p-2.5 text-xs text-white outline-none focus:border-brand-blue"
                  >
                    <option value="Education">Education</option>
                    <option value="Creative Arts">Creative Arts</option>
                    <option value="Automation">Automation</option>
                    <option value="Sustainability">Sustainability</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-brand-gray">Level</label>
                  <select
                    value={subLevel}
                    onChange={(e) => setSubLevel(Number(e.target.value))}
                    className="w-full bg-brand-navy border border-brand-purple/30 rounded-lg p-2.5 text-xs text-white outline-none focus:border-brand-blue"
                  >
                    <option value={1}>Level 1</option>
                    <option value={2}>Level 2</option>
                    <option value={3}>Level 3</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-brand-gray">Description</label>
              <textarea
                rows={3}
                placeholder="Explain what the AI does, what prompts were configured, and which Python imports were selected..."
                className="w-full bg-brand-navy border border-brand-purple/30 rounded-lg p-2.5 text-xs text-white outline-none focus:border-brand-blue"
                value={subDesc}
                onChange={(e) => setSubDesc(e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-brand-gray">Tech Tags (comma separated)</label>
              <input
                type="text"
                placeholder="Gemini API, React, Lottie, JSON"
                className="w-full bg-brand-navy border border-brand-purple/30 rounded-lg p-2.5 text-xs text-white outline-none focus:border-brand-blue"
                value={subTagString}
                onChange={(e) => setSubTagString(e.target.value)}
              />
            </div>

            <div className="flex justify-end pt-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 bg-brand-orange text-white font-semibold text-xs rounded-lg hover:scale-102 active:scale-95 transition-all flex items-center gap-2"
              >
                {isSubmitting ? "Uploading bundle..." : "Publish to Gallery"} <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
