import React from 'react';

export const Footer = () => {
  const footerSections = [
    { title: 'Support', links: ['Help Centre', 'AirCover', 'Disability support', 'Cancellation options'] },
    { title: 'Hosting', links: ['Host your home', 'Host an Experience', 'Community forum'] },
    { title: 'Nestly', links: ['Newsroom', 'New features', 'Careers', 'Investors'] },
  ];

  return (
    <footer className="bg-background-secondary border-t border-border px-4 md:px-16 py-12 text-sm text-text-secondary">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {footerSections.map((section, idx) => (
          <div key={idx} className="flex flex-col gap-3">
            <h3 className="font-bold text-text-primary text-xs uppercase tracking-wider">{section.title}</h3>
            {section.links.map((link, lIdx) => (
              <p key={lIdx} className="hover:underline cursor-pointer font-light">{link}</p>
            ))}
          </div>
        ))}
        <div className="flex flex-col gap-3">
          <h3 className="font-bold text-text-primary text-xs uppercase tracking-wider">Social</h3>
          <p className="hover:underline cursor-pointer font-light">Instagram</p>
          <p className="hover:underline cursor-pointer font-light">Twitter</p>
          <p className="hover:underline cursor-pointer font-light">Facebook</p>
        </div>
      </div>

      <div className="border-t border-border mt-10 pt-6 flex flex-col md:flex-row items-center justify-between text-xs max-w-7xl mx-auto gap-4">
        <p className="font-light">© 2026 Nestly, inc. · <span className="underline cursor-pointer">Terms</span> · <span className="underline cursor-pointer">Sitemap</span> · <span className="underline cursor-pointer">Privacy</span></p>
        <div className="flex items-center gap-4 font-semibold text-text-primary">
          <span className="cursor-pointer hover:underline flex items-center gap-1">🌐 English (IN)</span>
          <span className="cursor-pointer hover:underline">₹ INR</span>
        </div>
      </div>
    </footer>
  );
};
