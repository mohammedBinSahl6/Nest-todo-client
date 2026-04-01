import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';

export const Layout = () => {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20 flex flex-col items-center bg-mesh">
      <Navbar />
      <main className="mt-20 w-full flex-1 flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-700">
        <Outlet />
      </main>
      
      <footer className="w-full py-12 text-center text-[10px] uppercase font-black tracking-[0.6em] text-muted-foreground/10 border-t border-white/5 mt-20">
        &copy; 2026 ZENFLOW DESIGNS TO-DO. ALL RIGHTS RESERVED.
      </footer>
    </div>
  );
};
