import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { FadeUp } from "./FadeUp";
import { MIcon } from "./MIcon";

interface Message {
  id: string;
  role: "assistant" | "user";
  content: string;
  animateDelay?: number;
}

const SEED_MESSAGES: Message[] = [
  {
    id: "seed-1",
    role: "assistant",
    content:
      "欢迎来到汐屿。无论是悄然拔节的成长轨迹、经前轻声提醒，还是难以启齿的身体困惑与少女心事，都可以安心放在这里。",
    animateDelay: 0,
  },
  {
    id: "seed-2",
    role: "user",
    content:
      "快到生理期时总容易低落，也想多了解身体科普和护己常识；若走入人生的新时节，记录又会有什么不同？",
    animateDelay: 0.12,
  },
  {
    id: "seed-3",
    role: "assistant",
    content:
      "已为你开启「经前温柔提醒」，提前两天轻声提示。切换到成长期或特殊照护模式后，右侧「汐屿手记」也会同步更新。",
    animateDelay: 0.24,
  },
];

const CANNED_REPLY =
  "我记下了。已顺着你当前所处的阶段，为你整理好科学温柔的身体解读、日常照护建议与提前提醒计划。";

export const ChatPanel = ({
  animateMessagesIn = false,
}: {
  animateMessagesIn?: boolean;
}) => {
  const [messages, setMessages] = useState<Message[]>(SEED_MESSAGES);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
      animateDelay: 0,
    };
    const replyMsg: Message = {
      id: `assistant-${Date.now() + 1}`,
      role: "assistant",
      content: CANNED_REPLY,
      animateDelay: 0.12,
    };

    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10"
      style={{
        background: "rgba(8,8,10,0.6)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
      }}
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
        <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center">
          <MIcon name="auto_awesome" size={14} className="text-white/80" />
        </div>
        <div className="flex flex-col text-left">
          <span className="text-sm font-medium text-white">汐屿守望者</span>
          <span className="text-[11px] text-white/40">
            拔节 · 潮汐 · 护己与心事陪伴
          </span>
        </div>
      </div>

      <div
        ref={listRef}
        className="flex-1 overflow-y-auto scrollbar-hide px-4 py-5 space-y-4"
      >
        {messages.map((msg, i) => {
          const delay = animateMessagesIn
            ? msg.animateDelay ?? i * 0.12
            : 0;
          const isUser = msg.role === "user";
          return (
            <FadeUp key={msg.id} delay={delay} y={16}>
              <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed text-left ${
                    isUser
                      ? "bg-white/15 text-white/90"
                      : "bg-white/5 text-white/70 border border-white/5"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            </FadeUp>
          );
        })}
      </div>

      <div className="p-3 border-t border-white/5">
        <div className="liquid-glass rounded-2xl flex items-end gap-2 p-2">
          <textarea
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="写下心事、成长点滴，或任何身体困惑..."
            className="flex-1 resize-none bg-transparent px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none max-h-32"
          />
          <button
            type="button"
            onClick={sendMessage}
            aria-label="发送消息"
            className="bg-white text-black rounded-xl p-2 hover:bg-white/90 transition-colors"
          >
            <MIcon name="arrow_upward" size={16} className="text-black" />
          </button>
        </div>
      </div>
    </div>
  );
};
