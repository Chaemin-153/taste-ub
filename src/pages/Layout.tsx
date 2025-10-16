import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="flex w-screen h-screen">
      <Outlet />
    </div>
  );
};

export default Layout;
