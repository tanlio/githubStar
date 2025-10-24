import UploadImage from "./UploadImage";
import "./index.scss";

export default (props) => {
  return (
    <div className="chat-edit-tools">
      <UploadImage {...props}></UploadImage>
    </div>
  );
};
