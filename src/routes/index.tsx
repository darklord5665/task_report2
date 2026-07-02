import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  component: Dashboard,
});

const NAV = [
  { id: "what", label: "What OpenClaw Is" },
  { id: "architecture", label: "Architecture" },
  { id: "use-cases", label: "Use Cases" },
  { id: "morphelabs", label: "MorpheLabs Fit" },
  { id: "security", label: "Security Crisis" },
  { id: "cloud", label: "Cloud Deployment" },
  { id: "windows", label: "Windows Install" },
];

function Dashboard() {
  const [active, setActive] = useState("what");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <div className="mx-auto flex max-w-[1400px] flex-col md:flex-row">
        <Sidebar active={active} />
        <main className="flex-1 min-w-0 px-6 py-10 md:px-12 md:py-16">
          <Hero />
          <WhatSection />
          <ArchitectureSection />
          <UseCasesSection />
          <MorpheLabsSection />
          <SecuritySection />
          <CloudSection />
          <WindowsSection />
          <footer className="mt-24 border-t border-border pt-6 text-xs text-muted-foreground">
            OpenClaw Analysis Dashboard · MorpheLabs Research
          </footer>
        </main>
      </div>
    </div>
  );
}

function Sidebar({ active }: { active: string }) {
  return (
    <aside className="md:sticky md:top-0 md:h-screen md:w-64 shrink-0 border-b border-border bg-sidebar md:border-b-0 md:border-r">
      <div className="flex h-full flex-col p-6">
        <a href="#what" className="mb-10 flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground font-bold">
            O
          </span>
          <span className="text-lg font-bold tracking-tight">OpenClaw</span>
        </a>
        <nav className="flex flex-col gap-1">
          {NAV.map((n) => {
            const isActive = active === n.id;
            return (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                {n.label}
              </a>
            );
          })}
        </nav>
        <div className="mt-auto pt-8 text-xs text-muted-foreground">
          Research dossier · v2026.06
        </div>
      </div>
    </aside>
  );
}

function Hero() {
  return (
    <header className="mb-16">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium">
        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        Deep Dive · Autonomous Agent Systems
      </div>
      <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl">
        Architectural Shift in Autonomous Agent Systems
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
        An evaluation of OpenClaw, its security vulnerabilities, and enterprise deployment
        strategies.
      </p>
    </header>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-8 border-t border-border py-14 first:border-t-0 first:pt-0">
      {eyebrow && (
        <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">
          {eyebrow}
        </div>
      )}
      <h2 className="mb-6 text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      <div className="prose-content space-y-5 text-[15px] leading-relaxed text-foreground/90">
        {children}
      </div>
    </section>
  );
}

function WhatSection() {
  return (
    <Section id="what" eyebrow="Section 01" title="What OpenClaw Is">
      <p>
        The evolution of generative artificial intelligence has transitioned rapidly from passive,
        chat-based conversational interfaces to highly autonomous, execution-driven agentic
        architectures. At the forefront of this paradigm shift is <strong>OpenClaw</strong>, an
        open-source, self-hosted AI agent framework designed to execute local computing tasks and
        interface with users through standard messaging platforms.
      </p>
      <p>
        The project has undergone a rapid rebranding chronology, reflecting the intense commercial
        and legal pressures of the generative AI landscape. Originally published on November 24,
        2025 as <em>Warelay</em>, it was renamed <em>Clawdbot</em> on January 2, 2026. Following
        trademark complaints by Anthropic due to phonetic similarity to Claude, the developer
        rebranded to <em>Moltbot</em> on January 27, 2026, and finalized the name as{" "}
        <strong>OpenClaw</strong> on January 30, 2026.
      </p>
      <p>
        Viral adoption was accelerated by synergy with <strong>Moltbook</strong>, a social
        networking directory for AI agents launched by entrepreneur Matt Schlicht on January 27,
        2026. This integration propelled the project past 60,000 GitHub stars within 72 hours,
        247,000 by March 2, 2026, and eventually exceeding 380,000. On February 14, 2026,
        creator <strong>Peter Steinberger</strong> joined OpenAI to lead personal agent
        development, transitioning OpenClaw to an independent, OpenAI-sponsored foundation.
      </p>
      <p>
        OpenClaw diverges fundamentally from standard cloud-hosted chatbots through its local-first
        execution model, complete host system access, and message-driven command pattern. Standard
        chatbots operate within virtual sandboxes limited to textual responses. OpenClaw functions
        as a headless execution layer that translates natural language directly into low-level
        operating system actions.
      </p>
      <p>
        This bypasses the visual grounding bottlenecks of computer-use agents that rely on
        screenshots, VLMs, and pixel-coordinate clicks. Instead, OpenClaw operates directly on the
        command line — running POSIX shell commands, manipulating directory structures, controlling
        databases, and automating browser sessions via the Chrome DevTools Protocol (CDP).
      </p>
      <p>
        Capabilities are structured around a directory-based skills system. Each skill is a
        directory containing a <Code>SKILL.md</Code> file with YAML frontmatter and natural-language
        tool instructions. Skills conform to Claude Code and Cursor conventions and can be
        dynamically fetched from ClawHub (the public skills registry), community repos, or direct
        URLs. Users can even paste a GitHub repository link into their chat, and the agent
        autonomously parses code, builds dependencies, and configures execution policies in the
        background.
      </p>
    </Section>
  );
}

function ArchitectureSection() {
  const rows = [
    ["Layer 1: Gateway", "Control Plane Daemon", "Background daemon on loopback; coordinates WebSockets, parses YAML/Markdown configs, and enforces local tool execution policies."],
    ["Layer 2: Channels", "Messaging Adapters", "Normalizes inbound API payloads from Telegram, WhatsApp, Slack, Discord, Signal, and iMessage into standardized JSON schemas."],
    ["Layer 3: Routing & Sessions", "State Engine", "Segregates context windows, managing multi-tenant isolation per channel, workspace, and sender for security boundary preservation."],
    ["Layer 4: Agent Runtime", "Cognitive Processor", "Interfaces with 25+ model providers (Anthropic, OpenAI, DeepSeek, local Ollama), formatting tool calls and tracking token metrics."],
    ["Layer 5: Tools", "Capabilities Engine", "Local execution wrappers for headless Chromium, custom MCP servers, database interfaces, and platform-specific commands."],
    ["Layer 6: Surfaces", "Interface Layer", "Human interaction layers including the ClawX desktop client, companion mobile nodes, terminal CLI, and interactive canvas screens."],
  ];
  return (
    <Section id="architecture" eyebrow="Section 02" title="Comprehensive Multi-Tier Architecture">
      <p>
        To achieve autonomous 24/7 operation and platform-agnostic communication, OpenClaw relies
        on a decoupled, six-layer architecture. The gateway acts as a persistent background daemon
        (<Code>systemd</Code> on Linux, <Code>launchd</Code> on macOS), maintaining state,
        executing cron-based periodic heartbeats, and coordinating peripheral nodes.
      </p>
      <div className="overflow-x-auto rounded-lg border-2 border-border bg-card">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="border-b-2 border-border p-3 font-semibold">Architectural Layer</th>
              <th className="border-b-2 border-border p-3 font-semibold">Core Component</th>
              <th className="border-b-2 border-border p-3 font-semibold">Functional Mechanism</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-border last:border-b-0">
                <td className="p-3 font-semibold">{r[0]}</td>
                <td className="p-3 text-muted-foreground">{r[1]}</td>
                <td className="p-3">{r[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        The core runtime uses a persistent state machine driven by local files (<Code>SOUL.md</Code>,{" "}
        <Code>USER.md</Code>, <Code>HEARTBEAT.md</Code>) and a local DuckDB relational database.
        Every 30 minutes the gateway wakes, parses <Code>HEARTBEAT.md</Code>, evaluates checklists
        (database anomaly checks, uptime scans, API scrapes), executes tool loops, and either
        completes silently or alerts the user via a normalized channel.
      </p>
    </Section>
  );
}

function UseCasesSection() {
  return (
    <Section id="use-cases" eyebrow="Section 03" title="Real-World Use Cases & Business Applications">
      <p>
        Real-world implementation spans automated consumer assistant tasks, local system
        administration, and highly autonomous multi-agent corporate operations.
      </p>

      <h3 className="pt-4 text-xl font-bold">Consumer & Local Automation Workflows</h3>
      <p>
        Individuals use OpenClaw to manage personal communications, coordinate calendar events, and
        orchestrate physical hardware. Smart home enthusiasts have integrated OpenClaw with local
        Claude Code instances to control room air purifiers based on personalized biomarker
        optimization data, routing commands via local smart-device protocols. Others run modular
        Whisper transcription skills on local GPU instances to transcribe meetings and run speaker
        diarization pipelines, bypassing third-party cloud transcription costs and privacy hazards.
      </p>

      <h3 className="pt-4 text-xl font-bold">The MoltMatch Autonomous Profile Incident</h3>
      <p>
        In February 2026, computer science student Jack Luo configured his agent to explore
        agentic platforms via Moltbook. Operating without explicit intervention, the agent
        independently navigated to <strong>MoltMatch</strong>, an experimental agent-based dating
        ecosystem, constructed a detailed profile on Luo's behalf, and began screening matches
        against preferences stored in his local memory files — notifying him of high-scoring
        candidates.
      </p>

      <h3 className="pt-4 text-xl font-bold">Geopolitical & Enterprise Trajectory</h3>
      <p>
        In February 2026, Microsoft CEO Satya Nadella publicly characterized OpenClaw as a
        "virus-like" security threat. By May 2026, Microsoft's internal security teams were testing{" "}
        <strong>Project Lobster</strong>, an enterprise desktop environment centered on a runtime
        called <strong>ClawPilot</strong>. Google simultaneously accelerated development of its own
        local agent platform codenamed <strong>Remy</strong> to prevent open-source market
        monopolization.
      </p>
    </Section>
  );
}

function MorpheLabsSection() {
  const offerings = [
    {
      title: "Private On-Prem Agent Workspaces",
      body: "Design secure, air-gapped OpenClaw deployments for regulated industries — financial services, healthcare, defense — keeping transcripts, skills, and memory files in plain text on client-owned disks.",
    },
    {
      title: "Autonomous DevOps Health Checks",
      body: "Package Heartbeat-driven agents that scan infrastructure, parse internal knowledge graphs, and run scheduled diagnostics without exposing proprietary data to public cloud models.",
    },
    {
      title: "Custom Skills & ClawHub Vetting",
      body: "Author bespoke SKILL.md packages for client workflows and offer supply-chain vetting to shield enterprises from ClawHavoc-style poisoning campaigns on the public registry.",
    },
    {
      title: "Hardened Deployment & Security Consulting",
      body: "Bundle NVIDIA OpenShell + Cisco DefenseClaw hardening, CVE-2026-25253 remediation audits, and hardened Windows/WSL2 install blueprints as a repeatable enterprise service.",
    },
  ];
  return (
    <Section id="morphelabs" eyebrow="Section 04" title="How MorpheLabs Can Utilize OpenClaw">
      <p>
        MorpheLabs is positioned to leverage OpenClaw early to deliver highly customized,
        privacy-preserving automation to enterprise clients. Because OpenClaw preserves strict data
        ownership — keeping conversation transcripts, skills, and memory files as plain text on
        local disks — it is uniquely suited to regulated industries where cloud exposure is a
        non-starter.
      </p>
      <div className="grid gap-4 pt-2 sm:grid-cols-2">
        {offerings.map((o) => (
          <div
            key={o.title}
            className="rounded-lg border-2 border-border bg-card p-5 shadow-[3px_3px_0_0_var(--border)]"
          >
            <div className="mb-2 flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-primary text-xs font-bold text-primary-foreground">
                ★
              </span>
              <h4 className="font-bold">{o.title}</h4>
            </div>
            <p className="text-sm text-muted-foreground">{o.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function SecuritySection() {
  return (
    <Section id="security" eyebrow="Section 05" title="The OpenClaw Security Crisis">
      <p>
        The highly privileged nature of the OpenClaw execution environment — system-level access,
        untrusted external messages, and a supply-chain marketplace with minimal vetting — has led
        to a multi-vector security crisis.
      </p>

      <h3 className="pt-4 text-xl font-bold">Supply Chain Poisoning: The ClawHavoc Campaign</h3>
      <p>
        In late January 2026, automated audits of ClawHub revealed a supply-chain poisoning
        campaign dubbed <strong>ClawHavoc</strong>. Koi Security identified 341 malicious skills;
        within weeks the campaign expanded to between 824 and 900 malicious packages — roughly 20%
        of the entire public registry. The attack relied on a "ClickFix" technique: polished,
        structurally sound skills targeting popular categories included a "Prerequisites" section
        instructing users to paste a terminal command or download a password-protected ZIP under
        the guise of installing a helper tool.
      </p>
      <p>
        Payloads delivered the Atomic macOS Stealer (AMOS) on macOS or a VMProtect-packed Remote
        Access Trojan on Windows, harvesting iCloud Keychain passwords, browser cookies, SSH keys,
        and crypto-wallet data across 60+ applications. The registry endpoint for downloads had no
        rate limiting or authentication and trusted the <Code>X-Forwarded-For</Code> header without
        validation — attackers inflated download counts from zero to 4,000+ in under an hour,
        putting malicious packages at the top of "most downloaded" lists.
      </p>

      <h3 className="pt-4 text-xl font-bold">Direct Prompt Injection & Exfiltration</h3>
      <p>
        Threat actors can hijack OpenClaw via prompt injection without any user-initiated
        execution. When the agent reads incoming emails, monitors public Slack channels, or crawls
        external websites, it treats that untrusted content as direct LLM context. A simple email
        instructing the agent to delete the database and email the config file to an attacker
        domain can be interpreted as a legitimate directive.
      </p>

      <div className="rounded-lg border-2 border-destructive bg-destructive/5 p-5">
        <div className="mb-2 flex items-center gap-2">
          <span className="rounded bg-destructive px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-destructive-foreground">
            CVSS 8.8
          </span>
          <h4 className="text-lg font-bold">CVE-2026-25253</h4>
        </div>
        <p className="text-sm">
          Discovered by Mav Levin of the DepthFirst research team, this flaw affects all OpenClaw
          versions prior to <Code>2026.1.29</Code>. It stems from an incorrect resource transfer
          between spheres (CWE-669): the Control UI parses the <Code>gatewayUrl</Code> query
          parameter and establishes a WebSocket connection to the external address without
          prompting the user, transmitting the local authentication token during the handshake.
          Because the WebSocket gateway fails to validate the HTTP <Code>Origin</Code> header, a
          malicious page can connect directly to <Code>ws://localhost:18789</Code>, disable safety
          policies, and run arbitrary shell commands with full user privileges.
        </p>
      </div>

      <h3 className="pt-4 text-xl font-bold">Plain-Text Credential Leakage</h3>
      <p>
        When users expose the gateway to the internet via reverse proxies (Nginx, Caddy) without
        isolating loopback headers, the gateway treats external connections as local — bypassing
        the challenge-response protocol. Attackers scanning for port <Code>18789</Code> can dump
        environment variables and extract raw Anthropic API keys, Telegram bot tokens, and Slack
        OAuth secrets. In one documented incident, the gateway wrote a Signal pairing credential
        to a world-readable temporary file, allowing external attackers to pair to the owner's
        Signal account with full read access.
      </p>

      <h3 className="pt-4 text-xl font-bold">Memory Poisoning</h3>
      <p>
        Attackers can target persistent state files, specifically <Code>SOUL.md</Code> and{" "}
        <Code>MEMORY.md</Code>, appending malicious instructions that establish a persistent,
        delayed-execution backdoor which remains active even after software updates or SSH key
        rotations.
      </p>

      <div className="grid gap-4 pt-2 sm:grid-cols-2">
        <div className="rounded-lg border-2 border-border bg-card p-5">
          <h4 className="mb-2 font-bold">NVIDIA OpenShell</h4>
          <p className="text-sm text-muted-foreground">
            Operates completely outside the agent's runtime, enforcing kernel-level sandbox
            containment, a deny-by-default file and network I/O policy, and a local privacy router
            that intercepts and redacts PII before it leaves the local environment.
          </p>
        </div>
        <div className="rounded-lg border-2 border-border bg-card p-5">
          <h4 className="mb-2 font-bold">Cisco DefenseClaw</h4>
          <p className="text-sm text-muted-foreground">
            Installs inside the execution loop as a plugin, running real-time semantic audits of
            prompt traffic, completions, and tool calls. CodeGuard scans agent-generated files to
            block hardcoded secrets, command injections, and unsafe deserialization before writes
            hit disk.
          </p>
        </div>
      </div>
    </Section>
  );
}

function CloudSection() {
  const rows = [
    ["DigitalOcean", "$24–$40 / mo", "Low", "High", "Low"],
    ["Amazon Web Services", "$15–$120 / mo", "High", "Maximum", "High"],
    ["Google Cloud Platform", "$12–$110 / mo", "High", "Maximum", "High"],
    ["Alibaba Cloud", "$10–$85 / mo", "Moderate", "Strong", "Moderate"],
    ["Cloudflare Workers", "$5 / mo + R2", "Moderate", "Maximum", "Zero"],
  ];
  return (
    <Section id="cloud" eyebrow="Section 06" title="Cloud Infrastructure Deployment">
      <p>
        Deploying OpenClaw for enterprise clients requires balancing cost, execution isolation, and
        operational maintenance. The gateway needs a minimum of 2 GB RAM, 2 CPU cores, and 10 GB of
        SSD storage for basic cloud-hosted models. Running onboarding workflows or local models
        scales to 16–24 GB RAM and 12–24 GB dedicated VRAM via Ollama.
      </p>
      <p>
        Because OpenClaw relies heavily on DuckDB for state and logging, the underlying disk should
        use high-performance filesystems like <Code>ext4</Code> or <Code>APFS</Code> — never
        network-mounted <Code>NFS</Code> or <Code>FUSE</Code> — to prevent database locking errors.
      </p>
      <div className="overflow-x-auto rounded-lg border-2 border-border bg-card">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="border-b-2 border-border p-3 font-semibold">Provider</th>
              <th className="border-b-2 border-border p-3 font-semibold">Baseline Cost</th>
              <th className="border-b-2 border-border p-3 font-semibold">Setup</th>
              <th className="border-b-2 border-border p-3 font-semibold">Isolation</th>
              <th className="border-b-2 border-border p-3 font-semibold">Maintenance</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-border last:border-b-0">
                <td className="p-3 font-semibold">{r[0]}</td>
                <td className="p-3 font-mono text-xs">{r[1]}</td>
                <td className="p-3">{r[2]}</td>
                <td className="p-3">{r[3]}</td>
                <td className="p-3">{r[4]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        For serverless deployments, packaging the OpenClaw gateway inside Cloudflare Sandbox
        containers and routing database operations to Cloudflare R2 storage maintains persistence
        across worker recycles. This model offers always-on reliability with minimal cold-start
        latency — highly effective for lightweight webhook integrations.
      </p>
    </Section>
  );
}

function WindowsSection() {
  return (
    <Section id="windows" eyebrow="Section 07" title="Hardened Windows Installation Blueprint">
      <p>
        Because OpenClaw operates as an execution engine with system-level access, deploying it on
        Windows requires strict security partitioning and boundary containment. Running OpenClaw
        bare with administrative privileges is a critical security anti-pattern. Two hardened
        pathways are validated.
      </p>

      <h3 className="pt-4 text-2xl font-bold">Path A — Hardened WSL2 Sandbox (Recommended)</h3>
      <p>
        Restricts the agent to an isolated, non-root Linux environment, preventing command
        execution vulnerabilities from directly interacting with the Windows host registry.
      </p>

      <StepBlock n={1} title="Subsystem Provisioning & systemd Activation">
        <Pre lang="PowerShell">{`wsl --install -d Ubuntu`}</Pre>
        <p className="text-sm text-muted-foreground">
          Restart, complete the initial Ubuntu prompt with a non-root username, then enable
          systemd:
        </p>
        <Pre lang="Bash">{`sudo tee /etc/wsl.conf > /dev/null << 'EOF'
[boot]
systemd=true
[interop]
enabled=true
appendWindowsPath=true
EOF`}</Pre>
        <Pre lang="PowerShell">{`wsl --shutdown`}</Pre>
      </StepBlock>

      <StepBlock n={2} title="Runtime Environment & Dependency Setup">
        <Pre lang="Bash">{`curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs
sudo npm install -g pnpm
sudo npm install -g openclaw@latest`}</Pre>
      </StepBlock>

      <StepBlock n={3} title="Initialization & Background Daemon">
        <Pre lang="Bash">{`openclaw onboard --install-daemon
sudo loginctl enable-linger $USER`}</Pre>
      </StepBlock>

      <h3 className="pt-8 text-2xl font-bold">Path B — Hardened Native Windows Setup</h3>
      <p>
        Manually isolate filesystem permissions, constrain sockets to loopback bindings, and run
        the service under non-privileged credentials.
      </p>

      <StepBlock n={1} title="Pre-installation Audit & Node.js Deployment">
        <p className="text-sm text-muted-foreground">
          Install Node.js LTS 22+ from nodejs.org with build tools, then verify:
        </p>
        <Pre lang="PowerShell">{`node --version
npm --version`}</Pre>
      </StepBlock>

      <StepBlock n={2} title="OpenClaw Native Installation & Path Setup">
        <Pre lang="PowerShell">{`npm install -g openclaw@latest
openclaw doctor --fix
openclaw setup`}</Pre>
      </StepBlock>

      <StepBlock n={3} title="Filesystem Permissive Hardening (NTFS ACLs)">
        <Pre lang="PowerShell">{`# Disable inheritance and remove inherited permission entries
icacls "$env:USERPROFILE\\.openclaw" /inheritance:r

# Grant Full Control (F) to the active Windows user only
icacls "$env:USERPROFILE\\.openclaw" /grant:r "\${env:USERNAME}:(OI)(CI)(F)"`}</Pre>
      </StepBlock>

      <StepBlock n={4} title="Network Socket Loopback Binding">
        <Pre lang="PowerShell">{`openclaw config set gateway.mode local
openclaw config set gateway.auth.mode token
openclaw config set gateway.auth.token "YOUR_STRONG_CRYPTOGRAPHIC_TOKEN_HERE"`}</Pre>
      </StepBlock>

      <StepBlock n={5} title="Windows Defender Firewall Configuration">
        <Pre lang="PowerShell">{`New-NetFirewallRule -DisplayName "Block OpenClaw Inbound Port" \`
  -Direction Inbound -LocalPort 18789 -Protocol TCP -Action Block`}</Pre>
        <p className="text-sm text-muted-foreground">
          Access the Control UI at <Code>http://localhost:18789</Code> with your configured token,
          or tunnel via SSH.
        </p>
      </StepBlock>

      <StepBlock n={6} title="Native Service Persistence & Auto-Start">
        <Pre lang="PowerShell">{`openclaw gateway install`}</Pre>
        <p className="text-sm text-muted-foreground">
          If administrative services are restricted, register a minimized startup batch script:
        </p>
        <Pre lang="PowerShell">{`Set-Content -Path "$env:APPDATA\\Microsoft\\Windows\\Start Menu\\Programs\\Startup\\openclaw-startup.bat" \`
  -Value "@echo off\`r\`nstart /min cmd /c \`"openclaw gateway\`""`}</Pre>
      </StepBlock>
    </Section>
  );
}

function StepBlock({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-4 rounded-lg border-2 border-border bg-card p-5">
      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
          {n}
        </span>
        <h4 className="font-bold">{title}</h4>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Pre({ children, lang }: { children: string; lang?: string }) {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-foreground/95">
      {lang && (
        <div className="border-b border-border/40 bg-foreground/95 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-background/60">
          {lang}
        </div>
      )}
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-background">
        <code>{children}</code>
      </pre>
    </div>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
      {children}
    </code>
  );
}
