import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroCampaign from './components/HeroCampaign';
import LookbookArchive from './components/LookbookArchive';
import SavoirFaireSection from './components/SavoirFaireSection';
import EditorialJournal from './components/EditorialJournal';
import AtelierSection from './components/AtelierSection';
import LockedPageModal from './components/LockedPageModal';
import type { LookCategory } from './data/maisonData';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<LookCategory>('all');
  const [lockedPageTitle, setLockedPageTitle] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#F9F7F4] text-[#0D0C0C]">
      <Navbar onLockedPage={setLockedPageTitle} />

      <main>
        <HeroCampaign onExploreCollection={setActiveCategory} />

        <LookbookArchive
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onLockedPage={setLockedPageTitle}
        />

        <SavoirFaireSection
          onOpenBooking={() => setLockedPageTitle('Trải Nghiệm May Đo Riêng')}
        />

        <EditorialJournal onLockedPage={setLockedPageTitle} />

        <AtelierSection onLockedPage={setLockedPageTitle} />
      </main>

      <LockedPageModal
        pageTitle={lockedPageTitle}
        onClose={() => setLockedPageTitle(null)}
      />
    </div>
  );
}
