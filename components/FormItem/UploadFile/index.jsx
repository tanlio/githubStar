import { useMemo, useState } from "react";
import { Modal, Upload } from "antd";
// import useAmazon from "./useAmazon";
// import useSignToAmazon from "./useSignToAmazon";
import useSignToAliCloud from "./useSignToAliCloud";
import UploadAddPicture from "./UploadAddPicture";
import { randomId } from "./utils";
import "./index.scss";

const getBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });

const arrayToString = (arr = []) => {
  return arr.reduce(
    (total, e) =>
      e.status === "done" && e.percent === 100
        ? `${total ? "," : ""}${e.url}`
        : total,
    ""
  );
};

const stringToArray = (str = "") => {
  return str
    ? str.split(",").map((url, i) => ({
        name: url,
        url,
        uid: randomId(i),
        status: "done",
        percent: 100,
      }))
    : [];
};

/**
 * 文本组件
 * @param {form} 表单对象
 * @param {FormItem} 表单项
 * @param {label} 描述
 * @param {title} 表格标题
 * @param {name} 键名
 * @param {value} 默认值
 * @param {placeholder} 输入框内描述
 * @param {required} 默认选填
 * @param {validator} 自定义校验规则
 * @param {listType} ui类型
 */
function UploadFile({
  Form,
  form,
  label,
  name,
  value,
  placeholder,
  required,
  validator,
  listType = "picture-card",
  layout = "horizontal",
  maxCount = 1,
  fileName = false,
  accept = "",
}) {
  // 直接上传到亚马逊
  // const { action, method, headers, uploadParams, customConfig } = useAmazon({
  //   fileName,
  // });

  // 通过签名上传到亚马逊
  // const { action, method, headers, uploadParams, customConfig } = useSignToAmazon({
  //   fileName,
  // });

  // 通过签名上传到阿里云
  const { action, method, headers, uploadParams, customConfig } =
    useSignToAliCloud({
      fileName,
    });

  const formItemLayout =
    layout === "vertical"
      ? {
          labelCol: {
            span: 24,
          },
          wrapperCol: {
            span: 24,
          },
        }
      : {
          labelCol: {
            span: 6,
          },
          wrapperCol: {
            span: 16,
          },
        };

  const [fileList, setFileList] = useState(stringToArray(value));
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [previewTitle, setPreviewTitle] = useState("");

  function onChange({ file, fileList }) {
    setFileList(fileList);
    if (
      (file.status === "done" && file.percent === 100) ||
      file.status === "removed"
    ) {
      form.setFieldValue(name, fileList.map((e) => e.url).join(","));
      form.validateFields([name]);
    }
  }

  // 预览图片
  async function handlePreview(file) {
    setPreviewImage(file.preview || file.url);
    setPreviewOpen(true);
    setPreviewTitle(
      file.name || file.url.substring(file.url.lastIndexOf("/") + 1)
    );
  }

  // 关闭预览
  function handleCancel() {
    setPreviewOpen(false);
  }

  // 移除图片
  function onRemove(file) {}

  // 显示新增按钮
  const showAddButton = useMemo(
    () => fileList.length < maxCount,
    [fileList, maxCount]
  );

  const normFile = (e) => arrayToString(fileList);

  return (
    <>
      <Form.Item
        {...formItemLayout}
        label={label}
        name={name}
        initialValue={value}
        // valuePropName="name"
        getValueFromEvent={normFile}
        rules={[
          Object.assign(
            { required, message: "请上传" + label },
            validator && { validator }
          ),
        ]}
      >
        <div>
          <Upload
            {...customConfig}
            accept={accept}
            headers={headers}
            action={action}
            method={method}
            data={uploadParams}
            listType={listType}
            maxCount={maxCount}
            fileList={fileList}
            onPreview={handlePreview}
            onChange={onChange}
            onRemove={onRemove}
          >
            {showAddButton ? (
              listType === "picture-card" ? (
                "+Upload"
              ) : (
                <UploadAddPicture fileList={fileList} onChange={onChange} />
              )
            ) : null}
          </Upload>
        </div>
      </Form.Item>
      <Modal
        open={previewOpen}
        title={previewTitle}
        footer={null}
        onCancel={handleCancel}
      >
        <img
          alt="preview"
          style={{
            width: "100%",
          }}
          src={previewImage}
        />
      </Modal>
    </>
  );
}

export default UploadFile;
