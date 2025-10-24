import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Button, Checkbox, Tabs } from "antd";
import {
  UserOutlined,
  LockOutlined,
  FileImageOutlined,
} from "@ant-design/icons";
import "./index.scss";
import PictureCode from "./PictureCode";
import { useSelector, useDispatch } from "react-redux";
import { updateUserInfo } from "@slice/userInfo";
import { startLoading, stopLoading } from "@slice/loading";
import { sysLogin } from "./api";

import modules from "@components/FormItem/modules";

const appName = import.meta.env.VITE_APP_NAME + '-' + import.meta.env.VITE_COUNTRY_CODE; //产品名称

let id_key = "";

const Login = () => {
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.loading.value);
  const navigate = useNavigate();

  const [success, setSuccess] = useState(false);
  const [isLoad, setIsLoad] = useState(false);

  // 登录
  const onSubmit = async (values) => {
    const { remember, ...other } = values;
    const params = { ...other, id_key };
    await dispatch(startLoading());

    sysLogin(params)
      .then(async ({ data }) => {
        await dispatch(updateUserInfo(data));
        setSuccess(true);
      })
      .catch((err) => {
        setIsLoad(true);
      })
      .finally(() => {
        dispatch(stopLoading());
      });
  };

  const onPictureCodeCallback = (value) => {
    id_key = value;
  };

  useEffect(() => {
    if (success) {
      navigate("/", { replace: true });
    }
  }, [success]);

  const FormData = [
    {
      component: "Text",
      name: "username",
      placeholder: "用户名",
      prefix: <UserOutlined className="site-form-item-icon" />,
      required: true,
    },
    {
      component: "Text",
      password: true,
      name: "password",
      placeholder: "密码",
      prefix: <LockOutlined className="site-form-item-icon" />,
      required: true,
    },
    // {
    //   component: "Text",
    //   name: "valid_code",
    //   placeholder: "验证码",
    //   prefix: <FileImageOutlined className="site-form-item-icon" />,
    //   addonAfter: (
    //     <PictureCode isLoad={isLoad} setIsLoad={setIsLoad} onChange={onPictureCodeCallback} />
    //   ),
    //   required: true,
    // },
  ];

  const items = [
    {
      label: "账户密码登录",
      key: "1",
      children: (
        <Form
          name="normal_login"
          className="login-form"
          size="large"
          onFinish={onSubmit}
        >
          {FormData.map((e, index) => {
            const { component, ...other } = e;
            const C = modules[`./${component}/index.jsx`].default;
            return <C Form={Form} key={index} {...other} />;
          })}
          <Form.Item>
            <Form.Item
              name="remember"
              valuePropName="checked"
              initialValue={true}
              noStyle
            >
              <Checkbox>保持登录</Checkbox>
            </Form.Item>
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="login-form-button"
              block
              loading={loading}
            >
              登录
            </Button>
          </Form.Item>
        </Form>
      ),
    },
  ];

  return (
    <div className="d-flex align-center flex-column login-page">
      <div className="flex-1 d-flex align-center justify-center flex-column content">
        <h3 className="title">{appName}</h3>
        <p className="sub-title">{appName}后台管理系统</p>

        <Tabs defaultActiveKey="1" centered items={items} />
      </div>
      <p className="sub-title">当前版本号: 1.0.0</p>
    </div>
  );
};

export default Login;
