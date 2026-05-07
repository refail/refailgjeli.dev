import type { Message } from "./portfolioContent";

type ChatStreamRequest = {
  messages: Array<Pick<Message, "role" | "content">>;
  signal?: AbortSignal;
  onDelta: (text: string) => void;
};

export type ChatStreamDone = {
  threadId?: string;
  answer?: string;
  sources?: unknown[];
  chunks?: unknown[];
};

const CHAT_API_URL =
  import.meta.env.VITE_CHAT_API_URL ??
  "http://localhost:3005/api/chat/stream?site=refailgjeli.dev";

export async function streamChat({
  messages,
  signal,
  onDelta,
}: ChatStreamRequest): Promise<ChatStreamDone | null> {
  const response = await fetch(CHAT_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ messages }),
    signal,
  });

  if (!response.ok) {
    throw new Error(await getResponseError(response));
  }

  if (!response.body) {
    throw new Error("Chat response stream is unavailable right now.");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let donePayload: ChatStreamDone | null = null;

  const consumeEventBlock = (rawBlock: string) => {
    const lines = rawBlock.split(/\r?\n/);
    let eventName = "message";
    const dataLines: string[] = [];

    for (const line of lines) {
      if (line.startsWith("event:")) {
        eventName = line.slice(6).trim();
        continue;
      }

      if (line.startsWith("data:")) {
        dataLines.push(line.slice(5).trim());
      }
    }

    if (dataLines.length === 0) {
      return;
    }

    const parsed = safeParseJson(dataLines.join("\n"));

    if (!parsed) {
      return;
    }

    if (eventName === "delta" && typeof parsed.text === "string") {
      onDelta(parsed.text);
      return;
    }

    if (eventName === "done") {
      donePayload = parsed;
    }
  };

  while (true) {
    const { done, value } = await reader.read();

    buffer += decoder.decode(value ?? new Uint8Array(), { stream: !done });

    while (true) {
      const boundary = buffer.match(/\r?\n\r?\n/);

      if (!boundary || boundary.index === undefined) {
        break;
      }

      const block = buffer.slice(0, boundary.index);
      buffer = buffer.slice(boundary.index + boundary[0].length);

      if (block.trim()) {
        consumeEventBlock(block);
      }
    }

    if (done) {
      break;
    }
  }

  if (buffer.trim()) {
    consumeEventBlock(buffer.trim());
  }

  return donePayload;
}

async function getResponseError(response: Response) {
  const raw = await response.text();
  const parsed = safeParseJson(raw);

  if (parsed && typeof parsed.error === "string") {
    return parsed.error;
  }

  if (raw.trim()) {
    return raw.trim();
  }

  return `Chat request failed with status ${response.status}.`;
}

function safeParseJson(value: string): Record<string, unknown> | null {
  try {
    return JSON.parse(value) as Record<string, unknown>;
  } catch {
    return null;
  }
}
