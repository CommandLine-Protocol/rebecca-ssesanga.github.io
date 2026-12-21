/// <reference types="vite/client" />
import { Microscope, ShieldCheck, FileCheck2, Sprout, ScanFace, Fingerprint, BookOpen, UsersRound, Layers3, Palette, BrainCircuit, Sparkles, Gem, type LucideIcon } from 'lucide-react';
import profileData from '../content/profile.json';
import researchData from '../content/research.json';
import governanceData from '../content/governance.json';
import technicalData from '../content/technical.json';
import visionData from '../content/vision.json';
import experienceData from '../content/experience.json';
import educationData from '../content/education.json';

const icons: Record<string, LucideIcon> = { Microscope, ShieldCheck, FileCheck2, Sprout, ScanFace, Fingerprint, BookOpen, UsersRound, Layers3, Palette, BrainCircuit, Sparkles, Gem };

export const webUrl = (value?: string): string | undefined => {
  if (!value) return undefined;
  try { const url = new URL(value); return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : undefined; } catch { return undefined; }
};
export const mediaUrl = (value?: string): string | undefined => {
  if (!value || !/^\/(?:uploads|assets)\/[\w%./-]+$/i.test(value) || value.split('/').some(p => p === '..') || /%2e|%2f|%5c/i.test(value)) return undefined;
  return import.meta.env.BASE_URL + value.slice(1);
};
type Profile = {
  role: string; location: string; motto?: string; portrait?: string; portraitAlt?: string;
  bio: string[]; interests?: string[]; learning?: string[]; linkedin?: string; github?: string; instagram?: string; youtube?: string;
  creativeIntro?: string; creativeVision?: string; contact?: string; creativeSince?: string; creativeSubtitle?: string;
  brandHistory?: {period:string;title:string;body:string}[]; prototypeStatus?: string; prototypeSummary?: string; prototypeLink?: string;
  frameworks?: string[]; resumeTitle?: string; resumeSummary?: string; resumeHighlights?: string[];
};
const rawProfile = profileData as unknown as Profile;
export const profile = {...rawProfile, bio: rawProfile.bio || [], interests: rawProfile.interests || [], learning: rawProfile.learning || [],
  frameworks: rawProfile.frameworks || [], resumeHighlights: rawProfile.resumeHighlights || [], brandHistory: rawProfile.brandHistory || []};
export const links = {
  linkedin: webUrl(profile.linkedin) || 'https://www.linkedin.com/in/rebecca-ssesanga-042935187/',
  github: webUrl(profile.github) || 'https://github.com/rebecca-ssesanga',
  instagram: webUrl(profile.instagram) || 'https://www.instagram.com/nalybecks.hairstyles/',
  youtube: webUrl(profile.youtube),
  corn: 'https://github.com/rebecca-ssesanga/CornFAWDetector',
  hair: webUrl(profile.prototypeLink) || 'https://github.com/rebecca-ssesanga/nalybecks-afrofuturistic-ai',
};
export type Section = { heading: string; body: string };
export type Detail = { title: string; category: string; status?: string; summary: string; sections: Section[]; link?: string; linkLabel?: string; videoUrl?: string; body?: string; cover?: string; coverAlt?: string; attachment?: string; attachmentLabel?: string; date?: string; };
type Entry = Detail & { icon: string; theme?: string; tags?: string[] };
export type Project = Omit<Entry, 'icon'> & { icon: LucideIcon };
const projects = (data: unknown): Project[] => (Array.isArray(data) ? data as Entry[] : []).map(item => ({...item, icon: icons[item.icon] || BookOpen, theme: item.theme === 'gold' ? 'gold' : '', link: webUrl(item.link), sections: Array.isArray(item.sections) ? item.sections : []}));
export const research = projects(researchData);
export const governance = projects(governanceData);
export const technical = projects(technicalData);
export const vision = (visionData as unknown as {icon?:string;title:string;body:string}[]).map(item => ({...item, icon: icons[item.icon || ''] || Sparkles}));
export const experience = experienceData as unknown as {period:string;role:string;org:string;body:string}[];
export const education = educationData as unknown as {degree:string;school:string;date:string}[];
export const categories = ['AI Governance in Practice','Articles & Insights','Research & Publications','Project Updates','Nalybecks Hairstyles'] as const;
type RawPost = Detail & { seriesLabel?: string; order?: number; };
export type Post = Detail & { id: string; collection: string; order: number; };
const postFiles = import.meta.glob<RawPost>('../content/posts/*.json', { eager: true, import: 'default' });
export const insights: Post[] = Object.entries(postFiles).map(([path, post]) => ({
  ...post,
  id: path.split('/').pop()!.replace(/\.json$/, ''),
  collection: post.category,
  category: [post.category,post.seriesLabel].filter(Boolean).join(' • '),
  order: typeof post.order === 'number' && post.order > 0 ? post.order : 10000,
  sections: Array.isArray(post.sections) ? post.sections : [],
  videoUrl: webUrl(post.videoUrl), link: webUrl(post.link), cover: mediaUrl(post.cover), attachment: mediaUrl(post.attachment),
})).sort((a,b) => (b.date || '').localeCompare(a.date || '') || a.order - b.order || a.title.localeCompare(b.title));
