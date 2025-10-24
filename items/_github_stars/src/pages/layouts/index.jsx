import { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Layout } from "antd";
import { useSelector, useDispatch } from "react-redux";
import MySider from "./Slider";
import MyHeader from "./Header";
import Nav from "./Nav";
import "./style.scss";

const { Content } = Layout;

const Layouts = (props) => {
  const token = useSelector((state) => state.userInfo.token);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [[collapsed, setCollapsed], [broken, setBroken]] = [
    useState(false),
    useState(false),
  ];

  const setState = {
    setCollapsed,
    setBroken,
  };

  // eventName-事件名
  // value-状态值
  const onChang = (eventName, value) => {
    setState[eventName](value);
  };

  useEffect(() => {
    !token && navigate("/login", { replace: true });
  }, [token]);

  return (
    <Layout>
      <MySider broken={broken} collapsed={collapsed} onChang={onChang} />

      <Layout
        style={{
          marginLeft: broken ? 0 : collapsed ? 60 : 200,
          transition: "all 0.2s",
        }}
      >
        <MyHeader broken={broken} collapsed={collapsed} onChang={onChang} />

        <Content
          style={{
            position: "relative",
            minHeight: "100vh",
            padding: "64px 20px 20px",
            overflowX: "hidden",
          }}
        >
          {/* 面包屑导航 */}
          <Nav {...props}></Nav>

          {/* 导航守卫 */}
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default Layouts;
