import type { AdvancementItem } from '../data/profileData';

export function PixelCreeperBadge() {
  return (
    <svg width="20" height="20" viewBox="0 0 16 16" aria-hidden="true">
      <rect width="16" height="16" rx="2" fill="#22C55E" />
      <rect x="3" y="4" width="3" height="3" fill="#040711" />
      <rect x="10" y="4" width="3" height="3" fill="#040711" />
      <rect x="6" y="7" width="4" height="3" fill="#040711" />
      <rect x="4" y="9" width="8" height="4" fill="#040711" />
      <rect x="6" y="11" width="4" height="2" fill="#22C55E" />
    </svg>
  );
}

export function PixelDiamond({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="8" y="2" width="16" height="4" fill="#67E8F9" />
      <rect x="4" y="6" width="24" height="4" fill="#22D3EE" />
      <rect x="2" y="10" width="28" height="6" fill="#06B6D4" />
      <rect x="4" y="16" width="24" height="4" fill="#0891B2" />
      <rect x="8" y="20" width="16" height="4" fill="#0E7490" />
      <rect x="12" y="24" width="8" height="4" fill="#155E75" />
      <rect x="10" y="6" width="6" height="4" fill="#ECFEFF" />
      <rect x="8" y="10" width="4" height="4" fill="#CFFAFE" />
    </svg>
  );
}

export function AdvancementPixelIcon({ icon }: { icon: AdvancementItem['icon'] }) {
  if (icon === 'apple') {
    return (
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
        <rect x="13" y="3" width="6" height="5" fill="#22C55E" />
        <rect x="7" y="8" width="18" height="5" fill="#FACC15" />
        <rect x="5" y="13" width="22" height="10" fill="#EAB308" />
        <rect x="8" y="13" width="5" height="5" fill="#FEF08A" />
        <rect x="9" y="23" width="14" height="5" fill="#CA8A04" />
      </svg>
    );
  }
  if (icon === 'redstone') {
    return (
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
        <rect x="11" y="4" width="10" height="10" fill="#EF4444" />
        <rect x="13.5" y="6.5" width="5" height="5" fill="#FCA5A5" />
        <rect x="13.5" y="14" width="5" height="14" fill="#92400E" />
      </svg>
    );
  }
  if (icon === 'robot') {
    return (
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
        <rect x="6" y="5" width="20" height="22" fill="#CBD5E1" />
        <rect x="9" y="11" width="4.5" height="4.5" fill="#EF4444" />
        <rect x="18.5" y="11" width="4.5" height="4.5" fill="#EF4444" />
        <rect x="13.5" y="18" width="5" height="7" fill="#64748B" />
      </svg>
    );
  }
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="21" y="4" width="6" height="6" fill="#22D3EE" />
      <rect x="16" y="9" width="6" height="6" fill="#06B6D4" />
      <rect x="11" y="14" width="6" height="6" fill="#22D3EE" />
      <rect x="6" y="19" width="6" height="6" fill="#06B6D4" />
      <rect x="4" y="18" width="4" height="4" fill="#A855F7" />
      <rect x="12" y="24" width="4" height="4" fill="#A855F7" />
      <rect x="4" y="24" width="5" height="5" fill="#92400E" />
    </svg>
  );
}
