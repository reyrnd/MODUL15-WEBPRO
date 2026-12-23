import type { ReactNode } from 'react';
import { AppBackground } from './AppBackground';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="app-shell flex min-h-screen items-center justify-center px-4 py-10">
      <AppBackground />

      <div className="w-full max-w-sm animate-fade-in-up">
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <div className="neo-border flex h-14 w-14 items-center justify-center rounded-2xl bg-[#bef264] shadow-[4px_4px_0_0_#111111]">
            <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-[#111111]">
              <path
                d="M9 12.5 11 14.5 15.5 9.5"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M3 8.5c0-2.357 0-3.535.732-4.268C4.464 3.5 5.643 3.5 8 3.5h8c2.357 0 3.535 0 4.268.732C21 4.964 21 6.143 21 8.5v7c0 2.357 0 3.535-.732 4.268C19.535 20.5 18.357 20.5 16 20.5H8c-2.357 0-3.535 0-4.268-.732C3 19.035 3 17.857 3 15.5v-7Z"
                stroke="currentColor"
                strokeWidth="2.5"
              />
            </svg>
          </div>
          <div>
            <p className="inline-block -rotate-1 rounded-md border-2 border-[#111111] bg-[#fde047] px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#111111]">
              Perancangan &amp; Pemrograman Web
            </p>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111111]">
              {title}
            </h1>
            <p className="mt-1 text-sm font-medium text-[#4b4b4b]">{subtitle}</p>
          </div>
        </div>

        <div className="neo-card animate-pop-in rounded-2xl p-7" style={{ animationDelay: '0.1s' }}>
          {children}
        </div>
      </div>
    </div>
  );
}
