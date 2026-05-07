import type { ChangeEventHandler, FormEventHandler, RefObject } from "react";

import type { Message } from "./portfolioContent";

type ConversationPanelProps = {
  messages: Message[];
  draft: string;
  isTyping: boolean;
  streamRef: RefObject<HTMLDivElement | null>;
  onDraftChange: ChangeEventHandler<HTMLInputElement>;
  onSubmit: FormEventHandler<HTMLFormElement>;
};

function getMessageLabel(role: Message["role"]) {
  return role === "user" ? "You" : "Refail";
}

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function renderMessageParagraphs(message: Message) {
  return message.content
    .split("\n\n")
    .map((paragraph, i) => <p key={`${message.id}-${i}`}>{paragraph}</p>);
}

export function ConversationPanel({
  messages,
  draft,
  isTyping,
  streamRef,
  onDraftChange,
  onSubmit,
}: ConversationPanelProps) {
  const hasConversation = messages.length > 0 || isTyping;

  return (
    <section
      className={`hero-chat ${hasConversation ? "hero-chat--active" : "hero-chat--idle"}`}
      aria-labelledby="chat-title"
    >
      {!hasConversation ? (
        <div className="chat-intro">
          <p className="chat-header__title">Portfolio assistant</p>
          <h1 className="chat-title" id="chat-title">
            {getGreeting()}
          </h1>
          <p className="chat-intro__copy">
            Ask about experience, projects, stack, services, or contact details.
          </p>
        </div>
      ) : null}

      {hasConversation ? (
        <div className="message-stream-shell">
          <div
            className="message-stream"
            ref={streamRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            aria-label="Portfolio conversation"
          >
            {messages.map((message) => (
              <article
                key={message.id}
                className={`message ${message.role === "user" ? "message--user" : "message--assistant"}`}
              >
                <span className="message-role">
                  {getMessageLabel(message.role)}
                </span>
                <div className="message-body">
                  {renderMessageParagraphs(message)}
                </div>
              </article>
            ))}

            {isTyping ? (
              <div className="typing" aria-label="Reply in progress">
                <span className="typing-label">Refail AI is replying</span>
                <div className="typing-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="composer-stack">
        <form
          onSubmit={onSubmit}
          className={`composer-form ${hasConversation ? "composer-form--active" : ""}`}
        >
          <label htmlFor="question" className="sr-only">
            Ask a question about Refail
          </label>
          <input
            id="question"
            type="text"
            value={draft}
            onChange={onDraftChange}
            placeholder="What would you like to know about me?"
            className="composer-input"
            autoComplete="off"
          />

          <div className="composer-footer">
            <p className="composer-note">
              Try /about, /experience, /projects, /stack, /services, or /contact
            </p>
            <div className="composer-actions">
              <button
                type="submit"
                className="send-button"
                disabled={!draft.trim() || isTyping}
              >
                Send
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
