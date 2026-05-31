/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Student {
  id: string;
  name: string;
  avatarUrl: string;
  classGrade: string;
  schoolId: string;
  schoolName: string;
  xpTotal: number;
  levelTitle: string;
  streakDays: number;
  unlockedSkills: string[];
  completedLessons: string[];
  completedMissions: string[];
  earnedBadges: { badgeId: string; earnedAt: string }[];
}

export interface SkillNode {
  id: string;
  name: string;
  icon: string;
  xpRequired: number;
  level: 1 | 2 | 3;
  prerequisites: string[];
  description: string;
  learnedConcept: string;
  relatedProjectName: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  triggerCondition: string;
  visualStyle: string;
  icon: string; // lucide icon name
  xpValue: number;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  type: "daily" | "weekly" | "boss";
  dueAt: string;
  status: "locked" | "available" | "completed";
}

export interface StudentProject {
  id: string;
  title: string;
  description: string;
  demoUrl: string;
  thumbnailUrl: string;
  studentName: string;
  schoolName: string;
  level: 1 | 2 | 3;
  techTags: string[];
  category: string;
  likes: number;
  views: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  coverImage: string;
}

export interface School {
  id: string;
  name: string;
  city: string;
  state: string;
  studentCount: number;
  avgXp: number;
  partnerSince: string;
  planType: string;
}
