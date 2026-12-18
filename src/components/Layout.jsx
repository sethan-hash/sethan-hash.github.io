import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import LeftSidebar from './LeftSidebar';
import TopBar from './TopBar';
import RightSpine from './RightSpine';
import ResumeModal from './ResumeModal';

export default function Layout() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-[164px_minmax(0,1fr)_136px] bg-surface">
      <LeftSidebar />

      <div className="min-w-0 flex flex-col">
        <TopBar onOpenResume={() => setIsResumeOpen(true)} />
        <main className="flex-1 flex flex-col">
          <Outlet context={{ openResume: () => setIsResumeOpen(true) }} />
        </main>
      </div>

      <RightSpine />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
