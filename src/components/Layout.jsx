import { useMemo, useState } from 'react';
import { ResumeContext } from '../context/ResumeContext';
import LeftSidebar from './LeftSidebar';
import TopBar from './TopBar';
import RightSpine from './RightSpine';
import ResumeModal from './ResumeModal';

export default function Layout({ children }) {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const contextValue = useMemo(
    () => ({ openResume: () => setIsResumeOpen(true) }),
    []
  );

  return (
    <ResumeContext.Provider value={contextValue}>
      <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-[164px_minmax(0,1fr)_136px] bg-surface">
        <LeftSidebar />

        <div className="min-w-0 flex flex-col">
          <TopBar onOpenResume={() => setIsResumeOpen(true)} />
          <main className="flex-1 flex flex-col">{children}</main>
        </div>

        <RightSpine />

        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />
      </div>
    </ResumeContext.Provider>
  );
}
