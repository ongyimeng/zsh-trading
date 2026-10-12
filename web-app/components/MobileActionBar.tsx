"use client";

import { useEffect, useRef, useState } from "react";
import { externalLinkProps, getContactActions } from "@/components/contactActions";
import type { SiteContent } from "@/components/siteContent";

type MobileActionBarProps = {
  actions: SiteContent["actions"];
  label: string;
};

export default function MobileActionBar({ actions, label }: MobileActionBarProps) {
  const barRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const bar = barRef.current;
    const actionAreas = document.querySelectorAll(
      "#hero-actions, #contact-map-actions, #contact-actions",
    );
    if (!bar || !actionAreas.length || !("IntersectionObserver" in window)) return;

    let observer: IntersectionObserver;
    const observeActions = () => {
      observer?.disconnect();
      setVisible(false);
      const intersections = new Map<Element, boolean>();
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => intersections.set(entry.target, entry.isIntersecting));
          if (intersections.size === actionAreas.length) {
            setVisible(!Array.from(intersections.values()).some(Boolean));
          }
        },
        // Hide early as actions approach the space occupied by the bar.
        { rootMargin: `0px 0px ${bar.offsetHeight}px 0px` },
      );
      actionAreas.forEach((area) => observer.observe(area));
    };

    observeActions();
    const resizeObserver = new ResizeObserver(observeActions);
    resizeObserver.observe(bar);
    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
    };
  }, [actions]);

  return (
    <nav
      ref={barRef}
      aria-label={label}
      aria-hidden={!visible}
      inert={!visible}
      className={`md:hidden fixed inset-x-0 bottom-0 z-50 bg-white border-t border-slate-300 pb-[env(safe-area-inset-bottom)] transition-[opacity,transform] duration-150 motion-reduce:transition-none ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-full pointer-events-none"
      }`}
    >
      <div className="grid grid-cols-3 gap-2 p-2">
        {getContactActions(actions).map(({ key, label, href, external, Icon, className }) => (
          <a
            key={key}
            href={href}
            {...externalLinkProps(external)}
            className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg border-2 px-1 py-1.5 text-base font-semibold leading-tight ${className}`}
          >
            <Icon className="h-6 w-6 shrink-0" aria-hidden="true" />
            <span>{label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
