import { SessionControl } from '@/components/dev-settings/session-control';
import { Button } from '@/components/ui/button';
import { Popover, PopoverTitle, PopoverTrigger } from '@/components/ui/popover';

import { AppearanceSwitcher } from './appearance-switcher';

export function DevSettings() {
  return (
    <div className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-45 w-max max-w-[calc(100vw-2rem)] max-[760px]:right-[max(0.75rem,env(safe-area-inset-right))] max-[760px]:bottom-[max(0.75rem,env(safe-area-inset-bottom))]">
      <PopoverTrigger>
        <Button
          aria-label="Developer settings"
          className="group min-h-13 gap-[0.65rem] rounded-full border-line-strong bg-popover py-2 pr-4 pl-[0.55rem] text-xs font-bold tracking-[0.02em] shadow-[0_0.8rem_2rem_rgb(var(--shadow)/0.22)] backdrop-blur-lg transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_1.1rem_2.4rem_rgb(var(--shadow)/0.28)] [@media(prefers-reduced-transparency:reduce)]:bg-surface [@media(prefers-reduced-transparency:reduce)]:backdrop-filter-none supports-[not_(backdrop-filter:blur(1px))]:bg-surface"
          type="button"
          variant="outline"
        >
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-full bg-primary text-[1.1rem] text-primary-foreground transition-transform duration-250 group-data-[popup-open]:rotate-45"
          >
            ✦
          </span>
          <span>Dev settings</span>
        </Button>
        <Popover
          placement="top end"
          className="grid max-h-[min(36rem,calc(100svh-6rem))] w-[min(23rem,calc(100vw-2rem))] gap-[1.1rem] overflow-y-auto rounded-[1.25rem] border border-line-strong bg-popover/95 p-5 text-foreground shadow-[0_1.5rem_4rem_rgb(var(--shadow)/0.22)] backdrop-blur-xl max-[760px]:max-h-[calc(100dvh-5.5rem-env(safe-area-inset-top))] max-[760px]:w-[min(22rem,calc(100vw-1.5rem))]"
        >
          <div className="flex items-start justify-between [&_h2]:mt-[0.3rem] [&_h2]:mb-0 [&_h2]:text-[1.35rem] [&_h2]:tracking-[-0.04em] [&>span]:text-2xl [&>span]:text-primary">
            <div>
              <p className="eyebrow">Playground controls</p>
              <PopoverTitle level={2}>Dev settings</PopoverTitle>
            </div>
            <span aria-hidden="true">✦</span>
          </div>
          <p className="m-0 text-[0.8125rem] leading-normal text-muted-foreground">
            Tune the appearance and switch demo roles.
          </p>
          <div className="grid gap-[0.65rem] border-t pt-4">
            <p className="m-0 text-xs font-bold">Appearance</p>
            <AppearanceSwitcher />
          </div>
          <div className="grid gap-[0.65rem] border-t pt-4 [&_form]:grid [&_form]:gap-[0.65rem]">
            <p className="m-0 text-xs font-bold">Demo identity</p>
            <SessionControl />
          </div>
        </Popover>
      </PopoverTrigger>
    </div>
  );
}
