import { useState } from "react";
import { Menu } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import menus from "@item/router/menus";

function getItem(label, key, icon, children, type) {
  return {
    key,
    icon,
    children,
    label,
    type,
  };
}

const MenuItems = menus.map(({ name, path, children, icon: Icon }) => {
  if (!children) {
    return getItem(name, path, <Icon />);
  } else {
    return getItem(
      name,
      path,
      <Icon />,
      children.map((g) => (!g.hidden ? getItem(g.name, g.path) : null))
    );
  }
});

const reg = new RegExp(/\/[^\/]+(?=\/)/, "g");

const Menus = () => {
  const navigate = useNavigate();
  const locationInfo = useLocation();

  const defaultSelectedKeys = locationInfo.pathname;

  const pathKeys = locationInfo.pathname.match(reg) || [];
  const defaultOpenKeys = pathKeys.slice(0, 2);

  const [menuConfig, setMenuConfig] = useState({});

  // 点击SubMenu
  function onSelect({ key, keyPath }) {
    let [_, openKey] = keyPath;
    navigate(key);
    setMenuConfig(openKey ? { openKeys: [openKey] } : {});
  }

  function onOpenChange(openKeys) {
    setMenuConfig({ openKeys });
  }

  return (
    <Menu
      selectedKeys={[defaultSelectedKeys]}
      openKeys={defaultOpenKeys}
      theme="light"
      mode="inline"
      items={MenuItems}
      onSelect={onSelect}
      onOpenChange={onOpenChange}
      {...menuConfig}
    />
  );
};

export default Menus;
