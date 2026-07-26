import {
  Shield, Clock, Wrench, ThumbsUp, PhoneCall, Ruler, Hammer, CheckCircle,
  Building, LayoutGrid, Home, Droplets, Maximize, Store, ShieldCheck, Sparkles, type LucideIcon,
} from 'lucide-react';

/**
 * Single icon registry for CMS-driven content (features, process steps,
 * services all store an `icon` string column and look it up here).
 * Add new icons in exactly one place instead of duplicating a switch
 * statement per component.
 */
export const ICONS: Record<string, LucideIcon> = {
  Shield, Clock, Wrench, ThumbsUp, PhoneCall, Ruler, Hammer, CheckCircle,
  Building, LayoutGrid, Home, Droplets, Maximize, Store, ShieldCheck, Sparkles,
};

const FALLBACK_ORDER: LucideIcon[] = [Shield, Clock, Wrench, ThumbsUp, PhoneCall];

/** Resolves a CMS `icon` string to a component, with a stable positional fallback. */
export function resolveIcon(name: string | null | undefined, fallbackIndex = 0): LucideIcon {
  if (name && ICONS[name]) return ICONS[name];
  return FALLBACK_ORDER[fallbackIndex % FALLBACK_ORDER.length];
}

export function Icon({
  name,
  fallbackIndex = 0,
  className = 'h-6 w-6',
}: {
  name: string | null | undefined;
  fallbackIndex?: number;
  className?: string;
}) {
  const Cmp = resolveIcon(name, fallbackIndex);
  return <Cmp className={className} />;
}
