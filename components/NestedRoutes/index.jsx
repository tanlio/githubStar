import { Suspense, lazy } from "react";
import {
  createBrowserRouter,
  redirect,
  RouterProvider,
} from "react-router-dom";
import router from "@item/router";
import { getUserInfo } from "@slice/userInfo";
import { Spin, message } from "antd";
import { MessageApiContext } from "../MessageApi";

/**
 * 渲染子路由
 * @param {*} total
 * @param {*} e
 * @returns
 */
function checkChildren(total, e) {
  if (!e.children) {
    return total.concat(e);
  } else {
    return total.concat([
      {
        ...e,
        children: changeRouter(e.children, e.breadcrumb),
      },
    ]);
  }
}

/**
 * 渲染组件
 * @param {*} total
 * @param {*} e
 * @param {*} userRole
 * @returns
 */
function checkComponent(total, e, userRole) {
  if (e.component) {
    if (!e.white) {
      e.loader = async function () {
        const { token, role: userRole } = await getUserInfo();

        if (!token) {
          return redirect("/login");
        }

        if (e.role && !e.role.includes(userRole)) {
          return redirect("/404");
        }

        return null;
      };
    }
    // e.lazy = async function () {
    //   const C = await e.component();
    //   return { element: <C.default routeName={e.name} /> };
    // };
    e.lazy = async () => {
      const C = lazy(e.component);
      return {
        element: (
          <>
            <Suspense
              fallback={
                <Spin
                  style={{
                    width: "100%",
                    paddingTop: "40px",
                    textAlign: "center",
                  }}
                ></Spin>
              }
            >
              <C routeName={e.name} />
            </Suspense>
          </>
        ),
      };
    };
  }
  return checkChildren(total, e, userRole);
}

/**
 * 路由过滤器
 * @param {*} routes
 * @param {*} path
 * @returns
 */
const changeRouter = (routes, breadcrumb) => {
  return routes.reduce((total, e) => {
    if (breadcrumb) {
      return checkComponent(total, {
        ...e,
        breadcrumb:
          e.path !== breadcrumb.at(-1)?.path
            ? [...breadcrumb, { path: e.path, name: e.name }]
            : breadcrumb,
      });
    } else {
      return checkComponent(
        total,
        e.path === "/" && !e.name ? { ...e, breadcrumb: [] } : e
      );
    }
  }, []);
};

const routes = changeRouter(router);

const myRouter = createBrowserRouter(routes);

// 解析成路由列表
const Router = () => {
  const [messageApi, contextHolder] = message.useMessage();
  return (
    <>
      {contextHolder}
      <MessageApiContext.Provider value={messageApi}>
        <RouterProvider router={myRouter} />
      </MessageApiContext.Provider>
    </>
  );
};

export default Router;
