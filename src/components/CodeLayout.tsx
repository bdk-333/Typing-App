import { ParentComponent } from "solid-js";
import { A, useLocation } from "@solidjs/router";

export const CodeLayout: ParentComponent = (props) => {
  const location = useLocation();

  return (
    <div class="code-layout">
      <aside class="code-activity-bar">
        <A href="/" class="activity-item" title="Home">
          ⌂
        </A>
        <A href="/code" class="activity-item" classList={{ active: location.pathname === "/code" }} title="Code">
          {"</>"}
        </A>
        <A href="/settings" class="activity-item" title="Settings">
          ⚙
        </A>
      </aside>

      <aside class="code-sidebar">
        <div class="sidebar-section">
          <div class="sidebar-title">Explorer</div>
          <ul class="sidebar-tree">
            <li class="tree-item active">practice.js</li>
            <li class="tree-item muted">practice.py</li>
            <li class="tree-item muted">practice.cpp</li>
          </ul>
        </div>
        <div class="sidebar-section">
          <div class="sidebar-title">Languages</div>
          <ul class="sidebar-tree">
            <li class="tree-item">JavaScript</li>
            <li class="tree-item muted">Python</li>
            <li class="tree-item muted">C / C++</li>
            <li class="tree-item muted">Java</li>
          </ul>
        </div>
      </aside>

      <div class="code-workbench">
        <div class="code-tabs">
          <div class="code-tab active">practice.js</div>
          <A href="/type" class="code-tab muted">
            prose mode
          </A>
        </div>
        <div class="code-editor-area">{props.children}</div>
        <div class="code-statusbar">
          <span>JavaScript</span>
          <span>UTF-8</span>
          <span>Sequential typing</span>
          <span class="status-right">CodeMirror 6 — coming soon</span>
        </div>
      </div>
    </div>
  );
};
