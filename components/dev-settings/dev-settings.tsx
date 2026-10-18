import { Button } from '@/components/ui/button';
import { Popover, PopoverTitle, PopoverTrigger } from '@/components/ui/popover';
import { SessionControl } from '@/features/account/components/session-control';

import { AppearanceSwitcher } from './appearance-switcher';

export function DevSettings() {
  return (
    <div className="dev-settings">
      <PopoverTrigger>
        <Button
          aria-label="Developer settings"
          className="dev-settings-trigger"
          type="button"
          variant="outline"
        >
          <span
            aria-hidden="true"
            className="dev-settings-icon"
          >
            ✦
          </span>
          <span>Dev settings</span>
        </Button>
        <Popover
          placement="top end"
          className="dev-settings-panel w-[min(23rem,calc(100vw-2rem))] border border-border bg-popover/95 p-5 backdrop-blur-xl"
        >
          <div className="dev-settings-heading">
            <div>
              <p className="eyebrow">Playground controls</p>
              <PopoverTitle level={2}>Dev settings</PopoverTitle>
            </div>
            <span aria-hidden="true">✦</span>
          </div>
          <p className="dev-settings-description">Tune the appearance and switch demo roles.</p>
          <div className="dev-settings-section">
            <p className="dev-settings-label">Appearance</p>
            <AppearanceSwitcher />
          </div>
          <div className="dev-settings-section">
            <p className="dev-settings-label">Demo identity</p>
            <SessionControl />
          </div>
        </Popover>
      </PopoverTrigger>
    </div>
  );
}
