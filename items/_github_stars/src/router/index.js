import menus from "./menus";

const routes = [
  {
    path: "/login",
    component: () => import("../pages/login"),
    white: true,
  },
  {
    path: '/',
    component: () => import("../pages/layouts"),
    white: false,
    children: menus,
  },
  {
    path: "*",
    component: () => import("../pages/404"),
    white: true,
  },
];

export default routes;
