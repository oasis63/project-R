"use client";
import React, { useState } from "react";
import classes from "./page.module.css";
import { useSocket } from "../context/SocketProvider";

const page = () => {
  const { sendMessage, messages } = useSocket();
  const [message, setMessage] = useState("");

  return (
    <div>
      {/* <div>
        <h1> All Messages</h1>
      </div> */}
      <div>
        <input
          onChange={(e) => setMessage(e.target.value)}
          className={classes["chat-input"]}
          placeholder="Message ..."
        />
        <button
          onClick={(e) => sendMessage(message)}
          className={classes["send-button"]}
        >
          {" "}
          Send{" "}
        </button>
      </div>
      <div>
        {messages.map((e) => (
          <li key={Math.random() * 100}>{e}</li>
        ))}
      </div>
    </div>
  );
};

export default page;
