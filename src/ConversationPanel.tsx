import type { ChangeEventHandler, FormEventHandler, RefObject } from "react";

import type { ChatTopic, Message } from "./portfolioContent";

type ConversationPanelProps = {
  messages: Message[];
  draft: string;
  isTyping: boolean;
  chatTopics: ChatTopic[];
  streamRef: RefObject<HTMLDivElement | null>;
  onAskTopic: (topic: ChatTopic) => void;
  onDraftChange: ChangeEventHandler<HTMLTextAreaElement>;
  onSubmit: FormEventHandler<HTMLFormElement>;
};

function getMessageLabel(role: Message["role"]) {
  return role === "user" ? "You" : "Refail";
}

function getMessageClassName(role: Message["role"]) {
  return `message ${role === "user" ? "message--user" : "message--assistant"}`;
}

function renderMessageParagraphs(message: Message) {
  return message.content
    .split("\n\n")
    .map((paragraph) => (
      <p key={`${message.id}-${paragraph.slice(0, 24)}`}>{paragraph}</p>
    ));
}

export function ConversationPanel({
  messages,
  draft,
  isTyping,
  chatTopics,
  streamRef,
  onAskTopic,
  onDraftChange,
  onSubmit,
}: ConversationPanelProps) {
  return (
    <section
      className="conversation-panel"
      aria-labelledby="conversation-title"
    >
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
            className={getMessageClassName(message.role)}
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
            <span />
            <span />
            <span />
          </div>
        ) : null}
      </div>

      <div className="prompt-row" aria-label="Suggested prompts">
        {chatTopics.map((topic) => (
          <button
            key={topic.id}
            type="button"
            className="prompt-pill"
            onClick={() => onAskTopic(topic)}
            disabled={isTyping}
          >
            {topic.label}
          </button>
        ))}
      </div>

      <form onSubmit={onSubmit} className="composer-form">
        <label htmlFor="question" className="sr-only">
          Ask a question about Refail
        </label>
        <textarea
          id="question"
          rows={3}
          value={draft}
          onChange={onDraftChange}
          placeholder="Type /about, /experience, /projects, /stack, /services, or /contact."
          className="composer-input"
        />

        <div className="composer-footer">
          <p className="composer-note">
            Use slash commands to jump straight to the details you want.
          </p>
          <button
            type="submit"
            className="send-button"
            disabled={!draft.trim() || isTyping}
          >
            Send
          </button>
        </div>
      </form>
    </section>
  );
}
