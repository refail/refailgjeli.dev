import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

import { ConversationPanel } from "./ConversationPanel";
import { PortfolioSections } from "./PortfolioSections";
import { SiteHeader } from "./SiteHeader";
import {
  buildReply,
  chatTopics,
  createMessage,
  emailAddress,
  getDisplayPrompt,
  experienceItems,
  initialMessage,
  linkedinUrl,
  navigationItems,
  profileNotes,
  projectItems,
  serviceItems,
  type ChatTopic,
  type Message,
} from "./portfolioContent";

function App() {
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const streamRef = useRef<HTMLDivElement>(null);
  const replyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const stream = streamRef.current;
    if (!stream) return;

    stream.scrollTo({
      top: stream.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  const addReply = (answer: string) => {
    setIsTyping(true);
    replyTimerRef.current = window.setTimeout(() => {
      setMessages((current) => [...current, createMessage("assistant", answer)]);
      setIsTyping(false);
      replyTimerRef.current = null;
    }, 320);
  };

  const askTopic = (topic: ChatTopic) => {
    if (isTyping) return;

    setMessages((current) => [...current, createMessage("user", topic.prompt)]);
    addReply(topic.answer);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed = draft.trim();
    if (!trimmed || isTyping) return;

    setMessages((current) => [...current, createMessage("user", getDisplayPrompt(trimmed))]);
    setDraft("");
    addReply(buildReply(trimmed));
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="page-shell">
      <SiteHeader
        navigationItems={navigationItems}
        emailAddress={emailAddress}
        linkedinUrl={linkedinUrl}
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen((current) => !current)}
        onCloseMenu={closeMenu}
      />

      <main>
        <section className="hero-grid" id="top">
          <ConversationPanel
            messages={messages}
            draft={draft}
            isTyping={isTyping}
            chatTopics={chatTopics}
            streamRef={streamRef}
            onAskTopic={askTopic}
            onDraftChange={(event) => setDraft(event.target.value)}
            onSubmit={handleSubmit}
          />
        </section>

        <PortfolioSections
          profileNotes={profileNotes}
          experienceItems={experienceItems}
          projectItems={projectItems}
          serviceItems={serviceItems}
          emailAddress={emailAddress}
          linkedinUrl={linkedinUrl}
        />
      </main>
    </div>
  );
}

export default App;
