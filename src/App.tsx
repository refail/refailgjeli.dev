import { useEffect, useRef, useState, useCallback } from "react";
import type { FormEvent } from "react";

import { streamChat } from "./chatApi";
import { ConversationPanel } from "./ConversationPanel";
import { PortfolioSections } from "./PortfolioSections";
import { SiteHeader } from "./SiteHeader";
import {
  createMessage,
  emailAddress,
  getDisplayPrompt,
  experienceItems,
  linkedinUrl,
  navigationItems,
  profileNotes,
  projectItems,
  serviceItems,
  type Message,
} from "./portfolioContent";

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHeaderSolid, setIsHeaderSolid] = useState(false);
  const streamRef = useRef<HTMLDivElement>(null);
  const streamAbortRef = useRef<AbortController | null>(null);

  /* ── Scroll-aware header ── */
  useEffect(() => {
    const onScroll = () => {
      setIsHeaderSolid(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Auto-scroll message stream ── */
  useEffect(() => {
    const stream = streamRef.current;
    if (!stream) return;
    stream.scrollTo({ top: stream.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  /* ── Cleanup active stream ── */
  useEffect(() => {
    return () => {
      streamAbortRef.current?.abort();
    };
  }, []);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const trimmed = draft.trim();

      if (!trimmed || isTyping) return;

      const prompt = getDisplayPrompt(trimmed);
      const userMessage = createMessage("user", prompt);
      const assistantMessage = createMessage("assistant", "");
      const requestMessages = [...messages, userMessage].map(({ role, content }) => ({
        role,
        content,
      }));

      const abortController = new AbortController();
      streamAbortRef.current?.abort();
      streamAbortRef.current = abortController;

      let hasAssistantText = false;

      setMessages((current) => [...current, userMessage, assistantMessage]);
      setDraft("");

      setIsTyping(true);

      try {
        const donePayload = await streamChat({
          messages: requestMessages,
          signal: abortController.signal,
          onDelta: (text) => {
            hasAssistantText = true;
            setMessages((current) =>
              current.map((message) =>
                message.id === assistantMessage.id
                  ? { ...message, content: `${message.content}${text}` }
                  : message,
              ),
            );
          },
        });

        if (donePayload?.answer) {
          hasAssistantText = donePayload.answer.length > 0;
          setMessages((current) =>
            current.map((message) =>
              message.id === assistantMessage.id
                ? { ...message, content: donePayload.answer ?? message.content }
                : message,
            ),
          );
        }

        if (!hasAssistantText) {
          throw new Error("Agent did not return a response.");
        }
      } catch (error) {
        if (abortController.signal.aborted) {
          return;
        }

        const errorMessage = getChatErrorMessage(error);

        setMessages((current) =>
          current.map((message) => {
            if (message.id !== assistantMessage.id) {
              return message;
            }

            if (message.content.trim()) {
              return {
                ...message,
                content: `${message.content}\n\n${errorMessage}`,
              };
            }

            return { ...message, content: errorMessage };
          }),
        );
      } finally {
        if (streamAbortRef.current === abortController) {
          streamAbortRef.current = null;
        }

        setIsTyping(false);
      }
    },
    [draft, isTyping, messages],
  );

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  return (
    <>
      <div className="noise-overlay" aria-hidden="true" />

      <SiteHeader
        navigationItems={navigationItems}
        emailAddress={emailAddress}
        linkedinUrl={linkedinUrl}
        isHeaderSolid={isHeaderSolid}
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen((c) => !c)}
        onCloseMenu={closeMenu}
      />

      {/* ── Full-viewport hero — chat only, full width ── */}
      <section className="hero" id="top">
        <div className="hero-inner--full">
          <ConversationPanel
            messages={messages}
            draft={draft}
            isTyping={isTyping}
            streamRef={streamRef}
            onDraftChange={(event) => setDraft(event.target.value)}
            onSubmit={handleSubmit}
          />
        </div>
      </section>

      {/* ── Portfolio sections scroll below ── */}
      <PortfolioSections
        profileNotes={profileNotes}
        experienceItems={experienceItems}
        projectItems={projectItems}
        serviceItems={serviceItems}
        emailAddress={emailAddress}
        linkedinUrl={linkedinUrl}
      />
    </>
  );
}

export default App;

function getChatErrorMessage(error: unknown) {
  if (error instanceof Error) {
    if (error.name === "AbortError") {
      return "";
    }

    if (error.message === "Failed to fetch") {
      return "Agent is offline right now. Please try again in a moment.";
    }

    return error.message;
  }

  return "Agent is offline right now. Please try again in a moment.";
}
