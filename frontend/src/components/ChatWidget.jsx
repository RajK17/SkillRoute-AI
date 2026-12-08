import { useEffect, useRef, useState } from "react";
import api, { API_URL, authHeaders, errorMessage, notifySessionExpired } from "../lib/api";
import { useAuth } from "../context/AuthContext";

const SUGGESTIONS = [
  "What should I focus on this week?",
  "Suggest a project for my current topic",
  "Help me plan my study time",
  "Quiz me on what I've finished",
];

// Reads the newline-separated JSON events sent by POST /chat.
async function streamReply({ token, message, signal, onText }) {
  const res = await fetch(`${API_URL}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json", token },
    body: JSON.stringify({ message }),
    signal,
  });
  if (!res.ok) {
    if (res.status === 401) notifySessionExpired();
    const body = await res.json().catch(() => null);
    throw new Error(body?.message || "Something went wrong. Please try again.");
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) throw new Error("The connection was lost. Please try again.");
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop();
    for (const line of lines) {
      const event = JSON.parse(line);
      if (event.type === "text") onText(event.text);
      if (event.type === "error") throw new Error(event.message);
      if (event.type === "done") return;
    }
  }
}

function ChatWidget({ token }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");
  const abortRef = useRef(null);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open || loaded) return;
    let ignore = false;
    api
      .get("/chat", authHeaders(token))
      .then((res) => {
        if (ignore) return;
        setMessages(res.data.messages);
        setLoaded(true);
      })
      .catch((e) => !ignore && setError(errorMessage(e, "Could not load your chat. Close and reopen to retry.")));
    return () => {
      ignore = true;
    };
  }, [open, loaded, token]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, open]);

  useEffect(() => {
    if (open && loaded) inputRef.current?.focus();
  }, [open, loaded]);

  // Stop the reply if the user signs out.
  useEffect(() => () => abortRef.current?.abort(), []);

  async function send(text) {
    const message = text.trim();
    if (!message || streaming || !loaded) return;
    const before = messages;
    const abort = new AbortController();
    abortRef.current = abort;
    let reply = "";

    setError("");
    setDraft("");
    setStreaming(true);
    setMessages([...before, { role: "user", content: message }, { role: "assistant", content: "" }]);
    try {
      await streamReply({
        token,
        message,
        signal: abort.signal,
        onText: (chunk) => {
          reply += chunk;
          setMessages([...before, { role: "user", content: message }, { role: "assistant", content: reply }]);
        },
      });
    } catch (e) {
      // A stopped reply keeps what was written. A failed one puts the message back to retry.
      if (!abort.signal.aborted) setError(e.message);
      if (!abort.signal.aborted || !reply) {
        setMessages(before);
        setDraft(message);
      }
    } finally {
      setStreaming(false);
    }
  }

  async function clear() {
    setError("");
    try {
      await api.delete("/chat", authHeaders(token));
      setMessages([]);
    } catch (e) {
      setError(errorMessage(e, "Could not clear the chat."));
    }
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-20 rounded-full bg-black px-5 py-3 text-sm font-medium text-white shadow-lg"
      >
        Ask mentor
      </button>
    );
  }

  return (
    <section
      aria-label="Mentor chat"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      className="fixed bottom-5 right-5 z-20 flex h-[32rem] max-h-[calc(100vh-2.5rem)] w-96 max-w-[calc(100vw-2.5rem)] flex-col rounded-xl border border-gray-200 bg-white shadow-xl"
    >
      <header className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
        <h2 className="text-sm font-semibold">Skillroute mentor</h2>
        <div className="flex gap-3 text-xs text-gray-500">
          {messages.length > 0 && !streaming && (
            <button onClick={clear} className="hover:text-black">
              Clear chat
            </button>
          )}
          <button onClick={() => setOpen(false)} aria-label="Close chat" className="hover:text-black">
            ✕
          </button>
        </div>
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite" aria-busy={streaming}>
        {!loaded && !error && <p className="text-sm text-gray-500">Loading...</p>}
        {loaded && messages.length === 0 && (
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Hi! Ask me about your roadmap, or try one of these:</p>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="block w-full rounded-md border border-gray-200 px-3 py-2 text-left text-sm hover:border-black"
              >
                {s}
              </button>
            ))}
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <p
              className={`max-w-[85%] whitespace-pre-wrap break-words rounded-xl px-3 py-2 text-left text-sm ${
                m.role === "user" ? "bg-black text-white" : "bg-gray-100"
              }`}
            >
              {m.content || <span className="text-gray-500">Thinking...</span>}
            </p>
          </div>
        ))}
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(draft);
        }}
        className="flex gap-2 border-t border-gray-200 p-3"
      >
        <textarea
          ref={inputRef}
          aria-label="Message"
          rows={1}
          maxLength={2000}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              send(draft);
            }
          }}
          placeholder="Ask anything about your path"
          className="flex-1 resize-none rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
        />
        {streaming ? (
          <button type="button" onClick={() => abortRef.current?.abort()} className="rounded-md border border-gray-300 px-4 text-sm">
            Stop
          </button>
        ) : (
          <button
            type="submit"
            disabled={!draft.trim() || !loaded}
            className="rounded-md bg-black px-4 text-sm font-medium text-white disabled:opacity-40"
          >
            Send
          </button>
        )}
      </form>
    </section>
  );
}

// Only for signed-in learners. Keyed by token so chats never mix between accounts.
export default function Chat() {
  const { token, role } = useAuth();
  if (!token || role !== "user") return null;
  return <ChatWidget key={token} token={token} />;
}
