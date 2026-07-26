import { useEffect, useState } from 'react';
import { trustedPartnersService } from '../services/entityServices';
import type { TrustedPartner } from '../types';

export default function TrustedPartners() {
  const [partners, setPartners] = useState<TrustedPartner[]>([]);

  useEffect(() => {
    trustedPartnersService.list().then(setPartners).catch((e) => console.error('trusted_partners:', e));
    return trustedPartnersService.subscribe(() => {
      trustedPartnersService.list().then(setPartners).catch(() => {});
    });
  }, []);

  if (partners.length === 0) return null;

  const loop = [...partners, ...partners, ...partners];

  return (
    <section className="py-16 bg-frost border-y border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <h2 className="text-accent text-sm font-bold tracking-widest uppercase mb-2">شركاء النجاح</h2>
        <h3 className="text-2xl font-bold text-ink">نفتخر بالتعاون مع كبرى الشركات</h3>
      </div>
      <div className="relative flex overflow-x-hidden">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-12 py-4">
          {loop.map((p, i) => (
            <div key={i} className="w-48 h-24 bg-white rounded-lg shadow-sm flex items-center justify-center p-4 filter grayscale hover:grayscale-0 transition-all duration-300 border border-gray-100">
              <img src={p.logo_url} alt={p.name} loading="lazy" className="max-w-full max-h-full object-contain opacity-70 hover:opacity-100" />
            </div>
          ))}
        </div>
        <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center gap-12 py-4">
          {loop.map((p, i) => (
            <div key={i} className="w-48 h-24 bg-white rounded-lg shadow-sm flex items-center justify-center p-4 filter grayscale hover:grayscale-0 transition-all duration-300 border border-gray-100">
              <img src={p.logo_url} alt={p.name} loading="lazy" className="max-w-full max-h-full object-contain opacity-70 hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
