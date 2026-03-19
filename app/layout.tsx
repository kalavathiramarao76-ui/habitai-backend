import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'HabitAI — AI Habit Coach', description: 'Build better habits with AI-powered coaching.' };
export default function Layout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }
