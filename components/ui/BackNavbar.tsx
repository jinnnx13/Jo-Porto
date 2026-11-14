'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BackNavbar() {
  const router = useRouter();

  function handleBack() {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push('/');
    }
  }

  return (
    <>
    <nav
      className="fixed inset-x-0 top-0 z-50 border-b border-white/25 bg-white/20
        shadow-[0_8px_32px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.5)]
        backdrop-blur-xl backdrop-saturate-150
        dark:border-white/10 dark:bg-white/5
        dark:shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.15)]"
    >
      <div className="mx-auto flex h-12 max-w-6xl items-center px-6">
        <Button
          variant="ghost"
          size="lg"
          onClick={handleBack}
          className="rounded-full text-base hover:bg-white/30 dark:hover:bg-white/10"
        >
          <ArrowLeft className="size-5" />
          Back
        </Button>
      </div>
    </nav>

    {/* spacer matches the bar height */}
    <div aria-hidden className="h-12" />
  </>
  );
}