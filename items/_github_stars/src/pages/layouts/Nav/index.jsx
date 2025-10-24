import React, { useMemo } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { Breadcrumb } from "antd";
import menus from "@item/router/menus";

export default function Nav() {
  const local = useLocation();
  const pathname = local.hash || local.pathname;
  const params = useParams();

  // 替换路由单个参数字段
  const replaceUrlParams = (path, key) => {
    const reg = new RegExp(`:${key}`);
    return path.replace(reg, params[key]);
  };

  // 替换路由上所有的动态参数字段
  const replaceUrlAllParams = (path) => {
    const res = path.match(/(?<=:)[a-zA-Z]+/gi);
    if (res.length) {
      const realPath = res.reduce(
        (total, key) => replaceUrlParams(total, key),
        path
      );
      return realPath;
    } else {
      return path;
    }
  };

  // 检测静态路由
  const checkStaticRouting = (path) => {
    const reg = new RegExp(`^${path}`);
    return reg.test(pathname);
  };

  // 检测动态路由
  const checkDynamicRouting = (path) => {
    return checkStaticRouting(replaceUrlAllParams(path));
  };

  const setTitlePath = (e) => {
    if (
      e.name &&
      e.children &&
      (e.children[0].path === "" || e.children[0].path === e.path)
    ) {
      return (
        <Link
          to={!e.path.includes(":") ? e.path : replaceUrlAllParams(e.path)}
          style={{ color: "initial" }}
        >
          {e.name}
        </Link>
      );
    } else {
      return e.name;
    }
  };

  const getRoutePath = (list, routes) => {
    if (routes && routes.length) {
      const res = routes.find((e) => {
        if (e.path === "") return false;

        if (e.path === "/") {
          return e.path === pathname;
        }

        if (!e.path.includes(":")) {
          return checkStaticRouting(e.path);
        } else {
          return checkDynamicRouting(e.path);
        }
      });

      if (res) {
        return getRoutePath(
          [...list, { title: setTitlePath(res) }],
          res.children
        );
      } else {
        return list;
      }
    } else {
      return list;
    }
  };

  const items = useMemo(() => {
    return getRoutePath([], menus);
  }, [pathname]);

  const title = useMemo(() => {
    return items.at(-1)?.title;
  }, [items]);

  return (
    <div style={{ margin: "-20px -20px 20px", padding: "10px 20px 0" }}>
      {items.length > 1 ? (
        <Breadcrumb items={items} params={params}></Breadcrumb>
      ) : null}
      <h3>{title}</h3>
    </div>
  );
}
