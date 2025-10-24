import React from "react";
import { Layout } from "antd";
import { MenuUnfoldOutlined, MenuFoldOutlined } from "@ant-design/icons";
import Menus from "./Menus";

const { Sider } = Layout;

const MySider = (props) => {
  const { broken, collapsed, onChang } = props;

  // 触发响应式布局断点时的回调
  function onBreakpoint(value) {
    onChang("setBroken", value);
  }

  // 展开-收起时的回调函数，有点击 trigger 以及响应式反馈两种方式可以触发
  function onCollapse(value, type) {
    onChang("setCollapsed", value);
  }

  return (
    <Sider
      style={{
        position: "fixed",
        overflow: "hidden",
        maxWidth: "200px",
        height: "100%",
        left: 0,
        zIndex: 3,
      }}
      trigger={null}
      theme="light"
      collapsible
      collapsed={collapsed}
      breakpoint="md"
      collapsedWidth={broken ? 0 : 60}
      onBreakpoint={onBreakpoint}
      onCollapse={onCollapse}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          bottom: "0",
          width: "100%",
          maxWidth: "200px",
          padding: broken ? '0 0 44px' : "44px 0",
          boxSizing: "border-box",
          borderRight: "1px solid rgba(0,0,0,.08)",
          overflowX: "hidden",
          overflowY: "auto",
          zIndex: 3,
        }}
      >
        {/* 路由导航菜单 */}
        <Menus broken={broken} />
      </div>

      <div
        className="menus-switch"
        style={{
          position: "absolute",
          width: broken ? 'calc(100% - 1px)' : collapsed ? "59px" : "199px",
          transition: "0.1s",
          zIndex: 4,
          left: 0,
          bottom: 0,
          borderTop: "1px solid #f0f0f0",
          backgroundColor: '#fff',
          cursor: 'pointer'
        }}
        onClick={() => onChang("setCollapsed", !collapsed)}
      >
        {React.createElement(
          collapsed ? MenuUnfoldOutlined : MenuFoldOutlined,
          {
            className: "trigger",
            style: { color: "#000" },
          }
        )}
      </div>
    </Sider>
  );
};

export default MySider;
