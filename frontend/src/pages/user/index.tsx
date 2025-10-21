import AppLayout from "@/layouts/AppLayout";
import { DashboardOutlined, UserOutlined } from "@ant-design/icons";
import { Flex } from "antd";
import { Link } from "react-router-dom";

const UserPage = () => {
  return (
    <AppLayout
      pageName="Users"
      breadCrumbs={[
        {
          title: (
            <Link to={"/app/dashboard"}>
              <DashboardOutlined />
              <span className="ml-1">Beranda</span>
            </Link>
          ),
        },
        {
          title: (
            <Flex align="center">
              <UserOutlined />
              <span className="ml-1">Users</span>
            </Flex>
          ),
        },
      ]}
    >
      <div></div>
    </AppLayout>
  );
};

export default UserPage;
