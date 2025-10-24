import {
  ProjectOutlined,
  TagsOutlined,
} from "@ant-design/icons";

const menus = [
  {
    path: "/",
    name: "项目列表(All)",
    icon: ProjectOutlined,
    component: () => import("../pages/index"),
  },
  {
    path: "/not",
    name: "项目列表(Untagged)",
    icon: ProjectOutlined,
    component: () => import("../pages/not"),
  },
  {
    path: "/tags",
    name: "标签",
    icon: TagsOutlined,
    component: () => import("../pages/tags"),
  },
];

export default menus;
