import { JSX, ParentComponent, Show } from "solid-js";
import { A, useLocation } from "@solidjs/router";

const NAV_ITEMS = [
  { href: "/", label: "type", end: true },
  { href: "/orientation", label: "orientation" },
  { href: "/force-push", label: "force push" },
  { href: "/code", label: "code" },
  { href: "/history", label: "history" },
  { href: "/settings", label: "settings" },
];

type MonkeyLayoutProps = {
  title?: string;
  config?: JSX.Element;
  footer?: JSX.Element;
};

export const MonkeyLayout: ParentComponent<MonkeyLayoutProps> = (props) => {
  const location = useLocation();

  return (
    <div class="monkey-layout">
      <header class="monkey-header" data-route={location.pathname}>
        <div class="monkey-header-inner">
          <A href="/" class="brand">
            ngtt
          </A>
          <nav class="monkey-nav" aria-label="Main">
            {NAV_ITEMS.map((item) => (
              <A href={item.href} class="nav-link" activeClass="active" end={item.end}>
                {item.label}
              </A>
            ))}
          </nav>
        </div>
      </header>

      <main class="monkey-main">
        <Show when={props.title}>
          <h1 class="page-title">{props.title}</h1>
        </Show>
        <Show when={props.config}>
          <div class="test-config">{props.config}</div>
        </Show>
        {props.children}
        <Show when={props.footer}>
          <footer class="monkey-footer">{props.footer}</footer>
        </Show>
      </main>
    </div>
  );
};
