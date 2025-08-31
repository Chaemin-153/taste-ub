import MainSidebar from '@/components/ui/MainSidebar';
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="flex w-screen h-screen">
      <SidebarProvider>
        <MainSidebar />
        <SidebarInset>
          <SidebarTrigger className="md:hidden" />
          <Outlet />
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
};

export default Layout;
