import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV, CONTACT_EMAIL, LINKEDIN_URL, TAGLINE } from "./content";
import { Container } from "./ui";
import logoWordmark from "../../assets/logo-wordmark.png";

/** Official wordmark: red "L", purple "X" (#7030A0), black lettering. */
function Logo() {
  return (
    <Link to="/" className="flex shrink-0 items-center" aria-label="LightXcelerate home">
      <img src={logoWordmark} alt="LightXcelerate" className="h-6 w-auto sm:h-7" width={583} height={90} />
    </Link>
  );
}

function DesktopNav() {
  const { pathname } = useLocation();
  return (
    <ul className="hidden items-center gap-0.5 lg:flex">
      {NAV.map((group) => {
        const active = pathname === group.to || pathname.startsWith(group.to + "/");
        const base = `flex items-center gap-1 rounded-[6px] px-3 py-2 text-[0.95rem] whitespace-nowrap transition-colors ${
          active ? "text-signal font-medium" : "text-steel hover:text-ink"
        }`;
        if (!group.children) {
          return (
            <li key={group.to}>
              <NavLink to={group.to} className={base}>
                {group.label}
              </NavLink>
            </li>
          );
        }
        return (
          <li key={group.to} className="group relative">
            <NavLink to={group.to} className={base} aria-haspopup="true">
              {group.label}
              <ChevronDown size={15} className="text-mist transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
            </NavLink>
            {/* Drop-down: opens on hover or when tabbing into it */}
            <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <ul className="w-[300px] rounded-md border border-line bg-white p-2 shadow-[0_12px_32px_-12px_rgba(11,27,51,0.18)]">
                {group.children.map((c) => (
                  <li key={c.to}>
                    <NavLink
                      to={c.to}
                      end
                      className={({ isActive }) =>
                        `block rounded-[4px] px-3 py-2.5 transition-colors hover:bg-paper ${isActive ? "bg-paper" : ""}`
                      }
                    >
                      <span className="block text-[0.95rem] font-medium text-ink">{c.label}</span>
                      {c.summary && <span className="mt-0.5 block text-sm text-mist">{c.summary}</span>}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function MobileNav({ open }: { open: boolean }) {
  if (!open) return null;
  return (
    <nav id="mobile-menu" aria-label="Main" className="border-t border-line bg-white lg:hidden">
      <Container className="py-4">
        <ul>
          {NAV.map((group) => (
            <li key={group.to} className="border-b border-line py-3 last:border-b-0">
              <NavLink to={group.to} end className="block py-1 text-lg font-medium text-ink">
                {group.label}
              </NavLink>
              {group.children && (
                <ul className="mt-1 pl-3">
                  {group.children.map((c) => (
                    <li key={c.to}>
                      <NavLink
                        to={c.to}
                        end
                        className={({ isActive }) => `block py-1.5 ${isActive ? "text-signal font-medium" : "text-steel"}`}
                      >
                        {c.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Logo />
        <nav aria-label="Main">
          <DesktopNav />
        </nav>
        <button
          type="button"
          className="-mr-2 flex h-10 w-10 items-center justify-center rounded-[6px] text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>
      <MobileNav open={open} />
    </div>
  );
}

function Footer() {
  const company = [
    { label: "Careers", to: "/careers" },
    { label: "About us", to: "/about" },
    { label: "News and events", to: "/news" },
    { label: "Contact", to: "/contact" },
  ];
  return (
    <footer className="border-t border-line bg-white">
      <Container className="grid grid-cols-2 gap-10 py-16 md:grid-cols-12">
        <div className="col-span-2 md:col-span-4">
          <Logo />
          <p className="mt-4 text-[0.95rem] font-medium text-ink">{TAGLINE}</p>
          <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-steel">
            Optical I/O engines that connect GPUs, switches and memory across the AI data center.
          </p>
        </div>
        {NAV.filter((g) => g.children).map((g) => (
          <div key={g.to} className="md:col-span-3">
            <p className="text-sm font-semibold text-ink">{g.label}</p>
            <ul className="mt-4 space-y-2.5">
              {g.children!.map((c) => (
                <li key={c.to}>
                  <Link to={c.to} className="text-sm text-steel hover:text-ink">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="col-span-2 md:col-span-2">
          <p className="text-sm font-semibold text-ink">Company</p>
          <ul className="mt-4 space-y-2.5">
            {company.map((c) => (
              <li key={c.to}>
                <Link to={c.to} className="text-sm text-steel hover:text-ink">{c.label}</Link>
              </li>
            ))}
            <li><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-sm text-steel hover:text-ink">LinkedIn</a></li>
            <li><a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-steel hover:text-ink">Email us</a></li>
          </ul>
        </div>
      </Container>
      <Container className="flex flex-col gap-3 border-t border-line py-6 text-sm text-mist md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <span>© {new Date().getFullYear()} LightXcelerate Inc.</span>
          <Link to="/privacy" className="hover:text-ink">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-ink">Terms of Use</Link>
        </div>
        <p className="text-xs">UCIe, UALink, PCIe and CXL are trademarks of their respective owners.</p>
      </Container>
    </footer>
  );
}

/** Jump to the top whenever the page changes. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
