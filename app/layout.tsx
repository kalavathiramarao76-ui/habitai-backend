import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'HabitAI — AI Habit Coach API',
  description: 'Backend API for the HabitAI mobile app',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
