import React, { useEffect } from 'react';
import HomeV2Header from '../components/homev2/HomeV2Header';
import HomeV2Footer from '../components/homev2/HomeV2Footer';

/**
 * Unified full-width public marketing layout matching the TechnoXian Nigeria
 * modern design system (1640px container scale, frosted header, dark footer).
 */
export default function ModernPageLayout({ title, description, children }) {
  useEffect(() => {
    const prevTitle = document.title;
    if (title) {
      document.title = title;
    }

    let metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc ? metaDesc.getAttribute('content') : null;
    if (description) {
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', description);
    }

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc !== null) {
        metaDesc.setAttribute('content', prevDesc);
      }
    };
  }, [title, description]);

  return (
    <div className="tx-home-v2 w-full min-h-screen bg-white text-[#0B1220] overflow-x-clip flex flex-col">
      <HomeV2Header />
      <main className="w-full flex-1 pt-[72px]">{children}</main>
      <HomeV2Footer />
    </div>
  );
}
