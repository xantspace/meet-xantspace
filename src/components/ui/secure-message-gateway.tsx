"use client";

import React, { useState } from "react";
import { Send, Terminal, PlusIcon, User, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export function CreateCorners({ children }: { children: React.ReactNode }) {
  const positions = ["top-0 -left-3", "top-0 -right-3", "bottom-0 -left-3", "bottom-0 -right-3"];
  return (
    <div className="absolute z-10 inset-0 pointer-events-none">
      {positions.map((pos, index) => (
        <section key={index} className={`absolute ${pos}`}>{children}</section>
      ))}
    </div>
  );
}

export const SecureMessageGateway = () => {
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [field]: e.target.value }));

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim() || pending) return;
    setPending(true);
    setTimeout(() => {
      setPending(false);
      setSent(true);
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setSent(false), 4000);
    }, 2000);
  }

  const isReady = form.name.trim() && form.email.trim() && form.message.trim();

  return (
    <div className="flex items-center justify-center w-full p-4" style={{ background: '#05071a' }}>
      <div className="relative w-full max-w-2xl border border-white/15 border-dashed shadow-sm p-6 sm:p-10 rounded-none">

        <CreateCorners>
          <PlusIcon className="text-green-300" size={16} />
        </CreateCorners>

        {/* Grid background */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)`,
              backgroundSize: '32px 32px',
              WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 0% 0%, #000 50%, transparent 90%)',
              maskImage: 'radial-gradient(ellipse 80% 80% at 0% 0%, #000 50%, transparent 90%)',
            }}
          />
        </div>

        <div className="relative z-10">
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-[0.6rem] font-bold uppercase tracking-[0.2em] flex border-b border-b-green-400 pb-2 items-center gap-2 mb-2">
              <div className="size-1.5 bg-green-400 rounded-full animate-pulse" />
              <span className="text-green-400">Secure Channel</span>
            </h2>
            <h1 className="text-xl font-semibold text-white tracking-tight">
              Send a <span className="text-green-400">Message</span>
            </h1>
            <p className="text-white/40 text-xs mt-1 font-mono">All transmissions encrypted end-to-end.</p>
          </div>

          {sent && (
            <div className="mb-4 px-4 py-2 border border-green-500/30 bg-green-500/5 text-green-400 text-xs font-mono tracking-wide">
              ✓ MESSAGE TRANSMITTED SUCCESSFULLY
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {/* Name */}
            <div className="relative group">
              <div className="absolute -top-px -left-px w-2 h-2 border-t-2 border-l-2 border-green-500 opacity-0 group-focus-within:opacity-100 transition-all z-10" />
              <div className="absolute -bottom-px -right-px w-2 h-2 border-b-2 border-r-2 border-green-500 opacity-0 group-focus-within:opacity-100 transition-all z-10" />
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-green-400 transition-colors z-10">
                <User size={13} />
              </div>
              <input
                type="text"
                autoComplete="off"
                placeholder="FULL NAME >>"
                value={form.name}
                onChange={set('name')}
                disabled={pending}
                className={cn(
                  "w-full bg-white/5 border border-white/10 border-dashed h-10",
                  "font-mono text-[0.75rem] p-3 pl-10 outline-none transition-all text-white",
                  "placeholder:text-white/20 focus:bg-green-700/5 focus:border-green-500/50",
                  pending && "opacity-50 cursor-not-allowed"
                )}
              />
            </div>

            {/* Email */}
            <div className="relative group">
              <div className="absolute -top-px -left-px w-2 h-2 border-t-2 border-l-2 border-green-500 opacity-0 group-focus-within:opacity-100 transition-all z-10" />
              <div className="absolute -bottom-px -right-px w-2 h-2 border-b-2 border-r-2 border-green-500 opacity-0 group-focus-within:opacity-100 transition-all z-10" />
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-green-400 transition-colors z-10">
                <Mail size={13} />
              </div>
              <input
                type="email"
                autoComplete="off"
                placeholder="EMAIL ADDRESS >>"
                value={form.email}
                onChange={set('email')}
                disabled={pending}
                className={cn(
                  "w-full bg-white/5 border border-white/10 border-dashed h-10",
                  "font-mono text-[0.75rem] p-3 pl-10 outline-none transition-all text-white",
                  "placeholder:text-white/20 focus:bg-green-700/5 focus:border-green-500/50",
                  pending && "opacity-50 cursor-not-allowed"
                )}
              />
            </div>

            {/* Message */}
            <div className="relative group">
              <div className="absolute -top-px -left-px w-2 h-2 border-t-2 border-l-2 border-green-500 opacity-0 group-focus-within:opacity-100 transition-all z-10" />
              <div className="absolute -bottom-px -right-px w-2 h-2 border-b-2 border-r-2 border-green-500 opacity-0 group-focus-within:opacity-100 transition-all z-10" />
              <div className="absolute left-3.5 top-3.5 text-white/30 group-focus-within:text-green-400 transition-colors z-10">
                <Terminal size={13} />
              </div>
              <textarea
                placeholder="ENTER DIRECTIVE >>"
                value={form.message}
                onChange={set('message')}
                disabled={pending}
                rows={4}
                className={cn(
                  "w-full bg-white/5 border border-white/10 border-dashed resize-none",
                  "font-mono text-[0.75rem] p-3 pl-10 outline-none transition-all text-white",
                  "placeholder:text-white/20 focus:bg-green-700/5 focus:border-green-500/50",
                  pending && "opacity-50 cursor-not-allowed"
                )}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={pending || !isReady}
              className={cn(
                "w-full h-10 border bg-transparent font-bold uppercase text-[0.65rem] tracking-[0.2em] border-dashed transition-all flex items-center justify-center gap-2",
                isReady && !pending && "border-green-500/40 text-green-400 hover:bg-green-300/5 active:scale-95",
                (!isReady || pending) && "border-white/10 text-white/30 cursor-not-allowed"
              )}
            >
              <Send size={12} className={cn(pending && "animate-bounce")} />
              <span>{pending ? "TRANSMITTING..." : "SEND TRANSMISSION"}</span>
            </button>
          </form>

          {/* Status line */}
          <div className="mt-4 flex items-center justify-between">
            <span className="text-[0.55rem] font-mono uppercase tracking-widest text-white/30">
              Status:{' '}
              {pending
                ? <span className="text-white/40">Establishing Handshake...</span>
                : sent
                  ? <span className="text-green-400">Transmitted</span>
                  : <span className="text-green-500 border border-green-500 px-1">Ready</span>
              }
            </span>
            <span className="text-[0.55rem] font-mono text-white/20">SECURE_ID: 0x44FE1</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecureMessageGateway;
