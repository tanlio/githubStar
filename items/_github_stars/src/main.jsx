import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./store";
import App from "./App";
import { ConfigProvider } from "antd";
import zhCN from "antd/es/locale/zh_CN";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <ConfigProvider
      locale={zhCN}
      theme={{
        token: {
          borderRadius: 4,
        },
        components: {
          Menu: {
            itemHeight: 42,
            itemMarginBlock: 0,
            itemBorderRadius: 0,
            activeBarBorderWidth: 0,
            activeBarWidth: 8,
          },
          Statistic: {
            contentFontSize: 14,
          },
        },
      }}
    >
      <App />
    </ConfigProvider>
  </Provider>
);
