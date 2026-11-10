"use client";

import { X } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { Drawer } from "vaul";

function useIsWide() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(min-width: 1024px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return wide;
}

/** Glass sheet: bottom on phones, floating side panel on wide screens. */
export function Sheet({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  art,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  art?: ReactNode;
}) {
  const wide = useIsWide();
  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange} direction={wide ? "right" : "bottom"}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px]" />
        <Drawer.Content
          className={
            wide
              ? "glass-strong fixed inset-y-3 end-3 z-50 flex w-[460px] flex-col rounded-[var(--radius-xl)] outline-none"
              : "glass-strong fixed inset-x-0 bottom-0 z-50 flex max-h-[90dvh] flex-col rounded-t-[var(--radius-xl)] outline-none"
          }
        >
          {!wide ? <div className="mx-auto mt-2.5 h-1.5 w-11 shrink-0 rounded-full bg-line-2" aria-hidden /> : null}
          <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-2">
            <div className="flex min-w-0 items-center gap-3.5">
              {art}
              <div className="min-w-0">
                <Drawer.Title className="text-title-2">{title}</Drawer.Title>
                {description ? <Drawer.Description className="mt-0.5 text-body-sm text-ink-2">{description}</Drawer.Description> : <Drawer.Description className="sr-only">Details</Drawer.Description>}
              </div>
            </div>
            <Drawer.Close className="pressable -me-2 grid size-10 shrink-0 place-items-center rounded-full bg-card-2 text-ink-2 hover:text-ink" aria-label="Close">
              <X className="size-[18px]" strokeWidth={2} />
            </Drawer.Close>
          </div>
          <div className="overscroll-contain flex-1 overflow-y-auto px-6 pt-2 pb-6">{children}</div>
          {footer ? <div className="px-6 pt-2 pb-[max(1.25rem,env(safe-area-inset-bottom))]">{footer}</div> : null}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
