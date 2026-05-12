import React from "react";
import { Button, message } from "antd";

const Welcome = () => {
  const [messageApi, contextHolder] = message.useMessage();

  const info = () => {
    messageApi.info("Hello Welcome!");
  };

  return (
    <>
      {contextHolder}

      <Button type="primary" onClick={info}>
        Show Welcome Message
      </Button>
    </>
  );
};

export default Welcome;
