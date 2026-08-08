import { Link } from "@tanstack/react-router";
import { Globe, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <div className="flex items-center">
            <Globe className="h-8 w-8 text-gold" />
            <span className="ml-3 font-serif text-xl font-bold tracking-wider text-gold">
              FG MEDIA
            </span>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            A premium global initiative empowering communities through quality journalism,
            groundbreaking Virtual Intelligence (InViGIL), and national recognition of excellence.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-3">
              <Globe className="h-4 w-4 text-gold" /> www.fgco.in
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-gold" /> info@fgco.in
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-gold" /> +91 73820 98888
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              #107, 2nd Main, MLA Layout, RT Nagar, Bengaluru, Karnataka
            </li>
          </ul>
        </div>

        <div>
          <h3 className="section-label font-sans">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            <li>
              <Link to="/" className="hover:text-gold">Home</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-gold">About Us</Link>
            </li>
            <li>
              <Link to="/media" className="hover:text-gold">Media Publications</Link>
            </li>
            <li>
              <Link to="/technology" className="hover:text-gold">InViGIL Technology</Link>
            </li>
            <li>
              <Link to="/viera" className="hover:text-gold">ViERA Platform</Link>
            </li>
            <li>
              <Link to="/automobiles" className="hover:text-gold">Automobiles</Link>
            </li>
            <li>
              <Link to="/awards" className="hover:text-gold">HIT ViERA Awards</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-gold">Contact Us</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="section-label font-sans">Publications</h3>
          <ul className="mt-5 space-y-4 text-sm">
            {[
              ["HIT News", "English Weekly"],
              ["Happy India Times", "Telugu Weekly"],
              ["Kurukshetra", "Kannada Weekly"],
              ["InViGIL", "Virtual Commerce Platform"],
            ].map(([t, s]) => (
              <li key={t}>
                <span className="block text-foreground">{t}</span>
                <span className="block text-xs text-muted-foreground">{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="section-label font-sans">Powered by ViERA</h3>
          <div className="fg-card mt-5 rounded-xl p-5">
            <div className="fg-card-inner">
            <p className="font-serif text-2xl">InViGIL</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              World's First Virtual Commerce Platform — powered by ViERA (Virtual Intelligence
              Enabled Real Actor)
            </p>
            <Link
              to="/technology"
              className="mt-4 inline-block text-sm font-medium text-gold hover:underline"
            >
              Discover InViGIL →
            </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <div>
            <p>© 2026 FG Media and Safety Technologies Pvt Ltd. All rights reserved.</p>
            <a
              href="https://www.devindays.com"
              target="_blank"
              rel="noreferrer"
              className="mt-1.5 inline-block text-muted-foreground/70 transition-colors hover:text-gold"
            >
              Powered by DevInDays
            </a>
          </div>
          <p className="flex gap-6">
            <span>GST: 29AADCF9850F1ZC</span>
            <span className="tracking-[0.18em] text-gold">ISO 27001 CERTIFIED</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
