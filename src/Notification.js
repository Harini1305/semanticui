import React, { useState } from "react";

import { Button, Input, notification } from "antd";

const Notification = () => {
  const [name, setName] = useState("");

  const [api, contextHolder] = notification.useNotification();

  const saveData = () => {
    if (name === "") {
      api.error({
        message: "Error",
        description: "Enter Name",
      });

      return;
    }

    localStorage.setItem("username", name);

    api.success({
      message: "Success",
      description: "Stored Successfully",
    });

    setName("");
  };

  return (
    <div style={{ width: "300px" }}>
      {contextHolder}

      <Input
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <Button type="primary" onClick={saveData}>
        Save
      </Button>
    </div>
  );
};

export default Notification;
