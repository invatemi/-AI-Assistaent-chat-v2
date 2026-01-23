import { FC, useEffect, useRef } from "react";
import { RootState } from "@/app/store";
import { useSelector } from "react-redux";
import { Message } from "@/widgets";
import { Spin } from "antd";
import style from "./ChatSection.module.css";

const ChatSection: FC = () => {
 const { chats, activeChatId, status } = useSelector((state: RootState) => state.chat);
 const messages = activeChatId ? chats[activeChatId] || [] : [];
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, status]);

  return (
    <div className={style["chat-section"]}>
      <div className={style["container"]}>
        <div className={style["chat-section__scroller"]}>
          <div className={style["chat-section__wrapper"]} id="chat-wrapper">
            {messages.map((msg) => (
              <Message key={msg.id} message={msg} />
            ))}
            {status === "loading" && (
              <div className={style["chat-section__loading"]}>
                <Spin size="small" />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className={style["chat-section__fade-top"]} />
          <div className={style["chat-section__fade-bottom"]} />
        </div>
      </div>
    </div>
  );
};

export default ChatSection;