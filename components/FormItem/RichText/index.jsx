import { memo, useEffect, useMemo, useRef, useState } from "react";
import ReactQuill, { Quill } from "react-quill"; // ES6
import { ossSign, uploadFile } from "./api";
import { VideoBlot } from "./video";
import "react-quill/dist/quill.snow.css";
import "./index.scss";

Quill.register(
  {
    "formats/video": VideoBlot,
  },
  true
);

/**
 * 富文本组件
 * @param {FormItem} 表单项
 * @param {name} 键名
 * @param {value} 默认值
 * @param {label} 描述
 * @param {placeholder} 输入框内描述
 * @param {prefix} 表单内部左侧区域内容
 * @param {addonAfter} 表单内部右侧区域内容
 * @param {required} 默认选填
 * @param {validator} 自定义校验规则
 */
const RichText = ({
  Form,
  form,
  name,
  value = "",
  label = "",
  placeholder = "",
  prefix,
  addonAfter,
  required = false,
  validator,
}) => {
  const quillRef = useRef(null);
  const [content, setContent] = useState();

  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [1, 2, 3, 4, 5, 6, false] }],
          ["bold", "italic", "underline", "strike", "blockquote"], // toggled buttons
          ["blockquote", "code-block"],
          // [{ 'header': 1 }, { 'header': 2 }],               // custom button values
          [{ script: "sub" }, { script: "super" }], // superscript/subscript
          [{ indent: "-1" }, { indent: "+1" }], // outdent/indent
          [{ direction: "rtl" }], // text direction
          [{ size: ["small", false, "large", "huge"] }], // custom dropdown
          [
            { list: "ordered" },
            { list: "bullet" },
            { indent: "-1" },
            { indent: "+1" },
            { align: [] },
          ],
          [{ color: [] }, { background: [] }], // dropdown with defaults from theme
          [{ font: [] }],
          [{ align: [] }],
          ["link", "image", "video"],
          ["clean"],
        ],
        handlers: {
          image: () => chooseFile("image"), //点击图片标志会调用的方法
          video: () => chooseFile("video"),
        },
      },
    }),
    []
  );

  let timer = null;

  function onChange(html, time = 200) {
    let text = html !== "<p><br></p>" ? html : "";
    clearTimeout(timer);
    timer = setTimeout(() => {
      setContent(text);
      form.setFieldValue(name, text);
    }, time);
  }

  // function beforeUpload(file) {
  //   return new Promise((resolve) => {
  //     const [, suffix] = file.type.split("/");
  //     ossSign({ suffix: `.${suffix}` }).then(({ data }) => {
  //       const { key, policy, access_key_id, signature, url, upload_url } = data;
  //       const formData = new FormData();
  //       formData.append("key", key);
  //       formData.append("OSSAccessKeyId", access_key_id);
  //       formData.append("policy", policy);
  //       formData.append("Signature", signature);
  //       formData.append("success_action_status", 200);
  //       formData.append("file", file);
  //       resolve([upload_url, formData, url]);
  //     });
  //   });
  // }

  function beforeUpload(file) {
    return new Promise((resolve, reject) => {
      const file_ext = file.name.replace(/^.+\./gi, ".");
      // const formData = new FormData();
      // formData.append("file_ext", file_ext);
      // formData.append("file", file);
      // resolve(formData);

      // const suffix = file.name.match(/\.[a-zA-Z]+$/i)[0];



      ossSign({ suffix: file_ext })
        .then((res) => {
          const { upload_url, url, ...other } = res.data;

          const formData = new FormData();
          formData.append("key", other.key);
          formData.append("OSSAccessKeyId", other.access_key_id);
          formData.append("policy", other.policy);
          formData.append("Signature", other.signature);
          formData.append("file", file);

          uploadFile(upload_url, formData)
            .then((res) => {
              resolve(url);
            })
            .catch((err) => {
              reject(err);
            });
        })
        .catch((err) => {
          reject(err);
        });
    });
  }

  function insertVideo(src) {
    const editor = quillRef.current.getEditor(); //获取到编辑器本身
    const cursorPosition = editor.getSelection().index; //获取当前光标位置

    const timestamp = Date.now();
    // const src = "http://vjs.zencdn.net/v/oceans.mp4";
    const htmlText = `<video timestamp="${timestamp}" src="${src}"></video>`;
    const replaceHtmlText = `<p><video src="${src}"></video></p>`;
    const text = `&lt;video timestamp="${timestamp}" src="${src}"&gt;&lt;/video&gt;`;
    editor.insertText(cursorPosition, htmlText); //插入图片或视频
    const value = quillRef.current.value.replace(text, replaceHtmlText);
    editor.setSelection(cursorPosition + 1); //光标位置加1
    setTimeout(() => {
      setContent(value);
    }, 0);
  }

  function chooseFile(fileType) {
    let input = document.createElement("input");
    input.setAttribute("type", "file");
    input.setAttribute("accept", `${fileType}/*`);
    input.setAttribute("multiple", "multiple");
    input.click();
    input.onchange = async () => {
      let [file] = input.files;
      if (!file) return;
      try {
        const file_url = await beforeUpload(file);
        // uploadFile(formData).then((res) => {
        if (fileType === "video") {
          insertVideo(file_url);
          return;
        }
        const editor = quillRef.current.getEditor(); //获取到编辑器本身
        const cursorPosition = editor.getSelection().index; //获取当前光标位置
        editor.insertEmbed(cursorPosition, fileType, file_url); //插入图片或视频
        editor.setSelection(cursorPosition + 1); //光标位置加1
        // });
      } catch (err) {
        console.log(err);
      }
      input = null;
    };
  }

  useEffect(() => {
    onChange(value, 0);
  }, []);

  return (
    <Form.Item
      style={{ marginBottom: "24px" }}
      label={label}
      name={name}
      rules={[
        Object.assign(
          { required, message: "请输入" + label || placeholder },
          validator && { validator }
        ),
      ]}
    >
      <div className="text-editor">
        <ReactQuill
          ref={quillRef}
          value={content}
          modules={modules}
          onChange={onChange}
        />
      </div>
    </Form.Item>
  );
};

export default memo(RichText);
