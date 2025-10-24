export const VideoRender = ({
  title = "视频",
  dataIndex = "video_url",
  edit,
  listType,
  accept = "video/*",
  required = false
} = {}) => {
  return {
    title,
    dataIndex,
    component: "UploadFile",
    edit,
    listType,
    accept,
    required,
    // render: (v) => (
    //   <video
    //     src={v}
    //     controls
    //     style={{ width: "200px", height: "90px" }}
    //   ></video>
    // ),
  };
};
