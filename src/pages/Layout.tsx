import MainSidebar from '@/components/ui/mainSidebar';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="flex h-screen">
      <SidebarProvider>
        <MainSidebar />
        <main className="flex justify-stretch w-full">
          <SidebarTrigger />
          <Outlet />
        </main>
      </SidebarProvider>
    </div>
  );
};

export default Layout;
