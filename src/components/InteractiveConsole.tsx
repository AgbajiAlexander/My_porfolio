"use client";

import { useState } from "react";
import { Cpu, Code2, Server, Sparkles } from "lucide-react";

type TabKey = "profile" | "orchestrator" | "backend";

const TABS: { key: TabKey; label: string; icon: typeof Cpu; file: string }[] = [
  { key: "profile", label: "Developer DNA", icon: Sparkles, file: "alexander.json" },
  { key: "orchestrator", label: "AI Gateway", icon: Cpu, file: "api/mentor/chat.ts" },
  { key: "backend", label: "Go Monolith", icon: Server, file: "school_api/main.go" },
];

const SNIPPETS: Record<TabKey, string> = {
  profile: `{
  "name": "Alexander Agbaji",
  "role": "AI/ML & Software Developer",
  "location": "Abuja, Nigeria",
  "foundation": "B.Sc. Mathematics (ABU Zaria, 2012)",
  "languages": ["Python", "TypeScript", "Go"],
  "focus": [
    "LLM-Powered Applications",
    "Multi-Provider AI Orchestration",
    "Isolated Browser Code Sandboxes",
    "High-Uptime Modular Monoliths"
  ],
  "mentorship": "6+ learners mentored at WesOnline",
  "fluent_in": ["English", "Hausa", "Yoruba", "Idoma"]
}`,
  orchestrator: `// Multi-provider AI routing with Socratic fallback
export async function routeMentorChat(prompt: string) {
  const providers = ["google-gemini", "openai-gpt", "local-socratic"];

  for (const provider of providers) {
    try {
      return await invokeAIGateway({
        provider,
        systemRole: "Socratic Engineering Mentor",
        prompt,
      });
    } catch {
      continue; // Graceful failover across providers
    }
  }
}`,
  backend: `// Modular Monolith REST API for School Management
package main

import "net/http"

func main() {
    db := postgres.MustConnect(env.DatabaseURL)
    router := modules.NewSchoolRouter(db)

    // Built for clean boundaries & reliable uptime
    http.ListenAndServe(":8080", router)
}`,
};

export default function InteractiveConsole() {
  const [active, setActive] = useState<TabKey>("profile");

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 shadow-2xl shadow-emerald-950/20 backdrop-blur">
      {/* Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-950/80 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-rose-500/80" />
          <span className="h-3 w-3 rounded-full bg-amber-400/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
          <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-slate-400">
            <Code2 className="h-3.5 w-3.5 text-emerald-400" />
            {TABS.find((t) => t.key === active)?.file}
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-900 p-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = active === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActive(tab.key)}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  isActive
                    ? "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/40"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Code Body */}
      <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-slate-300 sm:text-[13px]">
        <code>{SNIPPETS[active]}</code>
      </pre>
    </div>
  );
}
