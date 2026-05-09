import { Github, Linkedin, Mail, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border/60 mt-10">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 flex flex-col sm:flex-row gap-6 items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-lg bg-gradient-primary grid place-items-center font-bold text-primary-foreground">M</div>
          <div>
            <div className="font-semibold">Mohini Pai</div>
            <div className="text-xs text-muted-foreground">© {new Date().getFullYear()} — All rights reserved.</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {[
            { icon: Github, href: "#", label: "GitHub" },
            { icon: Linkedin, href: "#", label: "LinkedIn" },
            { icon: Mail, href: "mailto:hello@example.com", label: "Email" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className="size-10 rounded-xl glass grid place-items-center hover:bg-white/5 hover:text-gradient transition"
            >
              <s.icon className="size-4" />
            </a>
          ))}
        </div>

        <div className="text-xs text-muted-foreground inline-flex items-center gap-1.5">
          Built with <Heart className="size-3.5 fill-primary text-primary" /> using React & Tailwind
        </div>
      </div>
    </footer>
  );
}
