import "./index.scss";

export default (props) => {
  return (
    <div className="chat-message-date-item">
      <div className="chat-message-date">{props.create_time}</div>
    </div>
  );
};
