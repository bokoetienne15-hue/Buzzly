import { getT } from '@gitroom/react/translation/get.translation.service.backend';

export const dynamic = 'force-dynamic';
import { ReactNode } from 'react';
import loadDynamic from 'next/dynamic';
import { AttributionComponent } from '@gitroom/frontend/components/auth/attribution.component';
import { MantineWrapper } from '@gitroom/react/helpers/mantine.wrapper';
import { Toaster } from '@gitroom/react/toaster/toaster';
const ReturnUrlComponent = loadDynamic(() => import('./return.url.component'));

export default async function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  const t = await getT();

  return (
    <MantineWrapper>
      <Toaster />
      <div className="flex min-h-screen w-screen flex-1 flex-col gap-3 bg-[#0e0e0e] p-3 text-white lg:flex-row">
        <ReturnUrlComponent />
        <AttributionComponent />
        <section className="flex min-h-[calc(100vh-24px)] w-full flex-col rounded-xl border border-[#292929] bg-[#1a1919] px-6 py-10 text-white shadow-2xl lg:w-[600px] lg:flex-none lg:px-10">
          <div className="mx-auto flex h-full w-full max-w-[440px] flex-1 flex-col justify-center gap-8">
            <a href="/" aria-label="Buzzly home" className="flex h-12 w-40 items-center">
              <img
                src="/buzzly-logo.png"
                alt="Buzzly"
                className="max-h-full max-w-full object-contain object-left"
              />
            </a>
            <div className="flex text-white">{children}</div>
            <p className="text-center text-xs text-[#777]">
              © {new Date().getFullYear()} Buzzly
            </p>
          </div>
        </section>
        <section className="relative hidden flex-1 flex-col items-center justify-center overflow-hidden rounded-xl border border-[#292929] bg-[radial-gradient(circle_at_50%_35%,#252525_0%,#171717_55%,#101010_100%)] px-10 text-center lg:flex">
          <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#2864f0] opacity-10 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-[#2864f0] opacity-10 blur-3xl" />
          <div className="relative z-10 max-w-xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#343434] bg-[#202020] px-4 py-2 text-xs font-bold tracking-[0.16em] text-[#8eafff]">
              <span className="h-2 w-2 rounded-full bg-[#4b7cff]" />
              BUZZLY WORKSPACE
            </div>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-white xl:text-5xl">
              {t('buzzly_auth_title', 'Your social media.')}
              <br />
              <span className="text-[#7da2ff]">
                {t('buzzly_auth_title_accent', 'All in one place.')}
              </span>
            </h2>
            <p className="mx-auto mt-6 max-w-md text-base leading-8 text-[#a3a3a3]">
              {t(
                'buzzly_auth_description',
                'Plan, publish and manage your social channels from one workspace.'
              )}
            </p>
            <div className="mt-10 grid grid-cols-3 gap-3">
              {[
                ['Instagram', '/icons/platforms/instagram.png'],
                ['Facebook', '/icons/platforms/facebook.png'],
                ['TikTok', '/icons/platforms/tiktok.png'],
                ['YouTube', '/icons/platforms/youtube.png'],
                ['LinkedIn', '/icons/platforms/linkedin.png'],
                ['X', '/icons/platforms/x.png'],
              ].map(([name, src]) => (
                <div
                  key={name}
                  className="flex items-center gap-2 rounded-lg border border-[#333] bg-[#202020] px-3 py-3 text-sm text-[#dedede]"
                >
                  <img src={src} alt="" className="h-5 w-5 object-contain" />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </MantineWrapper>
  );
}
