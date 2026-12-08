export const dynamic = 'force-dynamic';
import { ReactNode } from 'react';
import loadDynamic from 'next/dynamic';
import { AttributionComponent } from '@gitroom/frontend/components/auth/attribution.component';
import { MantineWrapper } from '@gitroom/react/helpers/mantine.wrapper';
import { Toaster } from '@gitroom/react/toaster/toaster';
const ReturnUrlComponent = loadDynamic(() => import('./return.url.component'));

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <MantineWrapper>
      <Toaster />
      <div className="buzzly-auth flex min-h-screen w-screen flex-1 flex-col gap-3 bg-[#f5f8ff] p-3 text-[#101828] lg:flex-row">
        <ReturnUrlComponent />
        <AttributionComponent />
        <section className="flex min-h-[calc(100vh-24px)] w-full flex-col rounded-2xl border border-[#e8edf5] bg-white px-6 py-10 shadow-[0_18px_60px_rgba(25,55,110,0.07)] lg:w-[520px] lg:flex-none lg:px-10">
          <div className="mx-auto flex h-full w-full max-w-[420px] flex-1 flex-col justify-center gap-8">
            <a href="/" aria-label="Buzzly home" className="flex h-14 w-40 items-center">
              <img src="/buzzly-logo.png" alt="Buzzly" className="max-h-full max-w-full object-contain object-left" />
            </a>
            <div className="flex text-[#101828]">{children}</div>
            <p className="text-center text-xs text-[#98a2b3]">© {new Date().getFullYear()} Buzzly</p>
          </div>
        </section>
        <section className="relative hidden flex-1 flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#e5ecfb] bg-[radial-gradient(circle_at_50%_35%,#ffffff_0%,#f1f5ff_55%,#e8efff_100%)] px-10 text-center lg:flex">
          <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#cbdcff] opacity-50 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-[#dce8ff] opacity-70 blur-3xl" />
          <div className="relative z-10 max-w-xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#dbe6ff] bg-white/80 px-4 py-2 text-xs font-bold tracking-[0.16em] text-[#2864f0]">
              <span className="h-2 w-2 rounded-full bg-[#2864f0]" /> BUZZLY WORKSPACE
            </div>
            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#101828] xl:text-5xl">
              All your social media.<br /><span className="text-[#2864f0]">One clear workspace.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-md text-base leading-8 text-[#667085]">
              Plan, publish and understand your social media from one calm, powerful workspace. Less switching. More creating.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {['Instagram', 'Facebook', 'TikTok', 'YouTube', 'LinkedIn', 'X'].map((name) => (
                <span key={name} className="rounded-full border border-[#e2e9f7] bg-white/90 px-4 py-2 text-xs font-semibold text-[#475467] shadow-sm">{name}</span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </MantineWrapper>
  );
}
