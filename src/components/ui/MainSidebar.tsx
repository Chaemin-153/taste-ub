import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { Bookmark, Home, User } from 'lucide-react';

const items = [
  {
    title: '홈',
    url: '#',
    icon: Home,
  },
  {
    title: '저장',
    url: '/favorites',
    icon: Bookmark,
  },
  {
    title: '내정보',
    url: '/mypage',
    icon: User,
  },
];

const MainSidebar = () => {
  return (
    <Sidebar>
      <SidebarHeader>
        <Button
          variant="outline"
          size="sm"
          className="mb-4 border-blue-600 text-gray-900"
        >
          <Search />
          음식점 검색
        </Button>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild>
                <a href={item.url}>
                  <item.icon />
                  <span>{item.title}</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
};

export default MainSidebar;
