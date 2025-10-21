import { menus } from "@/constants/SidebarMenu";
import { Link, useLocation } from "react-router-dom";

interface Props {
  collapsed: boolean;
}

const SidebarComponent = ({ collapsed }: Props) => {
  const location = useLocation();
  return (
    <>
      <div className="p-4 border-b">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center">
            <img src="" alt="" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <h2 className="text-lg font-semibold text-foreground">Admin Sistem</h2>
              <h2 className="text-sm text-foreground/70 leading-none">Short Link</h2>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2 mt-4">
        {menus.map((menu, index) => {
          return (
            <div className="mb-4" key={index}>
              {!collapsed && (
                <div className="px-4 py-2 text-xs font-medium text-gray-600 uppercase tracking-wider">
                  {menu.title}
                </div>
              )}

              <div className="space-y-1">
                {menu.items?.map((item) => {
                  const isActive = location.pathname.startsWith(item.path);
                  return (
                    <Link
                      to={item.path}
                      key={item.key}
                      className={`flex items-center w-full px-5 rounded-md py-3 text-left transition-all duration-200 ease-in-out ${isActive && "bg-primary text-white"} hover:bg-primary/50 hover:text-white ${collapsed && "justify-center"}`}
                    >
                      <span className="text-lg">{item.icon}</span>
                      {!collapsed && <span className="ml-3 font-medium text-lg">{item.label}</span>}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default SidebarComponent;
