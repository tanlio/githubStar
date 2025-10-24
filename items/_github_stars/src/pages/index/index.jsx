import {Card, Avatar, List, Space, Tag} from "antd";
import {useEffect, useState, createElement} from "react";
import {useLocation} from "react-router-dom";
import {
    GithubOutlined,
    ShareAltOutlined,
    StarOutlined,
    IdcardOutlined,
    BellOutlined,
} from "@ant-design/icons";
import {labelList, searchApi} from "./api";
import Tags from "./Tags";

const Gutter = [{xs: 24, sm: 24, md: 24, lg: 24, xl: 24, xxl: 24}];

const IconText = ({icon, text}) => (
    <Space>
        {createElement(icon)}
        {text}
    </Space>
);

export default function () {
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const queryLabelID = searchParams.get("label_id");

    const [loading, setLoading] = useState(true);
    const [options, setOptions] = useState([]);
    const [pageSize, setPageSize] = useState(20);
    const [data, setData] = useState([]);

    const getList = () => {
        searchApi({label_id: queryLabelID || 0}).then((res) => {
            setData(res.data ?? []);
            setLoading(false);
        });
    };

    const getOptions = () => {
        labelList().then((res) => {
            const data = res.data.map((e) => ({label: e.name, value: e.name}));
            setOptions(data);
        });
    };

    const onChange = (page, size) => {
        setPageSize(size)
    };

    useEffect(() => {
        getOptions();
        getList();
    }, []);

    return (
        <>
            <Card title="项目列表" bordered={false}>
                {/* <Row gutter={Gutter}>
          <Col
            {...{
              xs: 24,
              sm: 12,
              md: 12,
              lg: 8,
              xl: 8,
              xxl: 6,
            }}
          ></Col>
        </Row> */}

                <List
                    itemLayout="vertical"
                    size="large"
                    loading={loading}
                    // pagination={{
                    //   onChange,
                    //   pageSize,
                    // }}
                    dataSource={data}
                    // footer={
                    //   <div>
                    //     <b>ant design</b> footer part
                    //   </div>
                    // }
                    renderItem={(item) => (
                        <List.Item
                            key={item.title}
                            actions={[
                                <IconText
                                    icon={StarOutlined}
                                    text={item.stargazers_count}
                                    key="list-vertical-star-o"
                                />,
                                <IconText
                                    icon={ShareAltOutlined}
                                    text={item.forks_count}
                                    key="list-vertical-like-o"
                                />,
                                <IconText
                                    icon={GithubOutlined}
                                    text={<a href={item.html_url} target="_blank">View on github</a>}
                                    key="list-vertical-message"
                                />,
                                <IconText
                                    icon={IdcardOutlined}
                                    text={item.id}
                                    key="list-vertical-message"
                                />,
                                <IconText
                                    icon={BellOutlined}
                                    text={item.updated_time_str}
                                    key="list-vertical-message"
                                />,
                            ]}
                            extra={<Tags options={options} projectId={item.id} data={item.label}></Tags>}
                            // extra={
                            //   <img
                            //     draggable={false}
                            //     width={272}
                            //     alt="logo"
                            //     src="https://gw.alipayobjects.com/zos/rmsportal/mqaQswcyDLcXyDKnZfES.png"
                            //   />
                            // }
                        >
                            <List.Item.Meta
                                avatar={
                                    <a href={item.owner_html_url}>
                                        <Avatar src={item.owner_avatar_url}/>
                                    </a>
                                }
                                title={<a href={item.html_url}>{item.full_name}</a>}
                                description={item.language}
                            />
                            {item.description}
                        </List.Item>
                    )}
                />
            </Card>
        </>
    );
}
