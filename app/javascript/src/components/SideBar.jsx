import React, { useState } from "react";

import { Notes, List } from "@bigbinary/neeto-icons";
import { Button, Avatar } from "@bigbinary/neetoui";

const SideBar = () => {
  const [selected, setSelected] = useState("notes");

  return (
    <div className="flex h-screen w-16 flex-col justify-between border px-3 py-4">
      <div className="flex flex-col gap-4">
        <Button
          icon={Notes}
          size="large"
          style={selected === "notes" ? "primary" : "tertiary"}
          onClick={() => setSelected("notes")}
        />
        <Button
          icon={List}
          size="large"
          style={selected === "list" ? "primary" : "tertiary"}
          onClick={() => setSelected("list")}
        />
      </div>
      <Avatar size="large" user={{ name: "Samhitha Sriramagiri" }} />
    </div>
  );
};

export default SideBar;
