import type { Items } from "@/types/global";
import { DashboardOutlined, HistoryOutlined, LinkOutlined, UserOutlined } from "@ant-design/icons";

export const menus: Items[] = [
  {
    title: "Main",
    items: [
      {
        key: "dashboards",
        icon: <DashboardOutlined />,
        label: "Beranda",
        path: "/app/dashboard",
      },
    ],
  },
  {
    title: "Pengguna",
    items: [
      {
        key: "users",
        icon: <UserOutlined />,
        label: "Users",
        path: "/app/user",
        levels: [0],
      },
    ],
  },
  {
    title: "Menu Utama",
    items: [
      {
        key: "links",
        icon: <LinkOutlined />,
        label: "Links",
        path: "/app/link",
      },
      {
        key: "history",
        icon: <HistoryOutlined />,
        label: "Histories",
        path: "/app/history",
      },
    ],
  },
];
