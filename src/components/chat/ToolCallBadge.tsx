import { Loader2 } from "lucide-react";
import type { ToolInvocation } from "ai";

interface ToolCallBadgeProps {
  toolInvocation: ToolInvocation;
}

function getLabel(toolInvocation: ToolInvocation): string {
  if (toolInvocation.toolName !== "str_replace_editor") {
    return toolInvocation.toolName;
  }

  const args = toolInvocation.args as {
    command?: string;
    path?: string;
  };
  const filename = args.path ? args.path.split("/").pop() ?? args.path : "";

  switch (args.command) {
    case "create":
      return `Creating ${filename}`;
    case "str_replace":
    case "insert":
      return `Editing ${filename}`;
    case "undo_edit":
      return `Undoing edit to ${filename}`;
    case "view":
      return `Viewing ${filename}`;
    default:
      return filename;
  }
}

export function ToolCallBadge({ toolInvocation }: ToolCallBadgeProps) {
  const isDone = toolInvocation.state === "result";
  const label = getLabel(toolInvocation);

  return (
    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs border border-neutral-200">
      {isDone ? (
        <div className="w-2 h-2 rounded-full bg-emerald-500" />
      ) : (
        <Loader2 className="w-3 h-3 animate-spin text-blue-600" />
      )}
      <span className="text-neutral-700">{label}</span>
    </div>
  );
}
