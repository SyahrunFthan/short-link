import { LoadingComponent } from "@/components/global";
import { SidebarComponent } from "@/components/ui";
import { MenuOutlined } from "@ant-design/icons";
import { Breadcrumb, Button, ConfigProvider, Drawer, Grid, Layout, Typography } from "antd";
import type { ItemType } from "antd/es/breadcrumb/Breadcrumb";
import { Content, Header } from "antd/es/layout/layout";
import Sider from "antd/es/layout/Sider";
import idID from "antd/locale/id_ID";
import React, { useState } from "react";

interface Props {
  children: React.ReactNode;
  pageName?: string;
  breadCrumbs?: ItemType[];
}

const { useBreakpoint } = Grid;

const AppLayout: React.FC<Props> = ({ children, breadCrumbs, pageName }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileDrawer, setMobileDrawer] = useState(false);
  const [loading, setLoading] = useState(true);
  const { lg } = useBreakpoint();

  if (loading) return <LoadingComponent setLoading={setLoading} />;

  return (
    <ConfigProvider locale={idID}>
      <Layout className="min-h-screen">
        <Sider
          trigger={null}
          collapsible
          collapsed={collapsed}
          className="hidden lg:block bg-white border-r"
          width={320}
          collapsedWidth={80}
          hidden={!lg}
        >
          <SidebarComponent collapsed={collapsed} />
        </Sider>

        <Drawer
          placement="left"
          onClose={() => setMobileDrawer(false)}
          open={mobileDrawer}
          className="lg:hidden"
          width={320}
          closable={false}
        >
          <SidebarComponent collapsed={collapsed} />
        </Drawer>
        <Layout>
          <Header className="bg-slate-100 px-4 !py-9 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                type="text"
                icon={<MenuOutlined />}
                onClick={() => {
                  if (window.innerWidth >= 1024) {
                    setCollapsed(!collapsed);
                  } else {
                    setMobileDrawer(true);
                  }
                }}
              />
            </div>
          </Header>
          <Content className="p-6 bg-slate-100">
            {pageName && <Typography.Title level={2}>{pageName}</Typography.Title>}

            <Breadcrumb
              className="mt-[-12px]"
              style={{ fontSize: 16 }}
              items={breadCrumbs && breadCrumbs.length > 0 ? breadCrumbs : []}
            />

            <main className="my-5">{children}</main>
          </Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
};

export default AppLayout;
