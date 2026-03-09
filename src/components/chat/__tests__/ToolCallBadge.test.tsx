import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ToolCallBadge } from "../ToolCallBadge";
import type { ToolInvocation } from "ai";

afterEach(() => {
  cleanup();
});

function makeToolInvocation(
  overrides: Partial<ToolInvocation> & { args?: Record<string, unknown> }
): ToolInvocation {
  return {
    toolCallId: "test-id",
    toolName: "str_replace_editor",
    state: "result",
    result: "Success",
    args: {},
    ...overrides,
  } as ToolInvocation;
}

test("shows 'Creating <filename>' for create command (result state)", () => {
  render(
    <ToolCallBadge
      toolInvocation={makeToolInvocation({
        args: { command: "create", path: "src/Card.jsx" },
      })}
    />
  );
  expect(screen.getByText("Creating Card.jsx")).toBeDefined();
});

test("shows spinner when in-progress (call state)", () => {
  const { container } = render(
    <ToolCallBadge
      toolInvocation={makeToolInvocation({
        state: "call",
        args: { command: "create", path: "src/Card.jsx" },
      })}
    />
  );
  expect(screen.getByText("Creating Card.jsx")).toBeDefined();
  // green dot is absent; spinner SVG is present
  expect(container.querySelector(".animate-spin")).toBeTruthy();
  expect(container.querySelector(".bg-emerald-500")).toBeNull();
});

test("shows green dot when done (result state)", () => {
  const { container } = render(
    <ToolCallBadge
      toolInvocation={makeToolInvocation({
        args: { command: "create", path: "src/Card.jsx" },
      })}
    />
  );
  expect(container.querySelector(".bg-emerald-500")).toBeTruthy();
  expect(container.querySelector(".animate-spin")).toBeNull();
});

test("shows 'Editing <filename>' for str_replace command", () => {
  render(
    <ToolCallBadge
      toolInvocation={makeToolInvocation({
        args: { command: "str_replace", path: "src/App.jsx" },
      })}
    />
  );
  expect(screen.getByText("Editing App.jsx")).toBeDefined();
});

test("shows 'Editing <filename>' for insert command", () => {
  render(
    <ToolCallBadge
      toolInvocation={makeToolInvocation({
        args: { command: "insert", path: "src/utils.ts" },
      })}
    />
  );
  expect(screen.getByText("Editing utils.ts")).toBeDefined();
});

test("shows 'Undoing edit to <filename>' for undo_edit command", () => {
  render(
    <ToolCallBadge
      toolInvocation={makeToolInvocation({
        args: { command: "undo_edit", path: "src/index.ts" },
      })}
    />
  );
  expect(screen.getByText("Undoing edit to index.ts")).toBeDefined();
});

test("shows 'Viewing <filename>' for view command", () => {
  render(
    <ToolCallBadge
      toolInvocation={makeToolInvocation({
        args: { command: "view", path: "README.md" },
      })}
    />
  );
  expect(screen.getByText("Viewing README.md")).toBeDefined();
});

test("shows just filename for unknown command", () => {
  render(
    <ToolCallBadge
      toolInvocation={makeToolInvocation({
        args: { command: "unknown_cmd", path: "src/foo.ts" },
      })}
    />
  );
  expect(screen.getByText("foo.ts")).toBeDefined();
});

test("falls back to raw toolName for non-str_replace_editor tools", () => {
  render(
    <ToolCallBadge
      toolInvocation={makeToolInvocation({
        toolName: "file_manager",
        args: { command: "delete", path: "src/old.ts" },
      })}
    />
  );
  expect(screen.getByText("file_manager")).toBeDefined();
});
