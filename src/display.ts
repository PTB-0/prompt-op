import pc from "picocolors";

const WIDTH = Math.min((process.stderr as NodeJS.WriteStream).columns ?? 80, 100);
const LINE = "─".repeat(WIDTH);

export function showDiff(original: string, optimized: string): void {
  const err = process.stderr;
  err.write("\n");
  err.write(pc.dim(LINE) + "\n");
  err.write(pc.bold("  prompt-op") + pc.dim(" — optimized prompt ready\n"));
  err.write(pc.dim(LINE) + "\n\n");

  err.write(pc.dim("  ORIGINAL\n"));
  err.write(pc.dim("  " + original.replace(/\n/g, "\n  ")) + "\n\n");

  err.write(pc.green(pc.bold("  OPTIMIZED\n")));
  err.write(pc.green("  " + optimized.replace(/\n/g, "\n  ")) + "\n\n");

  err.write(pc.dim(LINE) + "\n");
}

export function showPassThrough(reason: string): void {
  process.stderr.write(pc.dim(`prompt-op: ${reason} — using original prompt.\n`));
}

export function showError(message: string): void {
  process.stderr.write(pc.yellow(`prompt-op: ${message}\n`));
}

export function startSpinner(): () => void {
  const frames = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
  let i = 0;
  process.stderr.write(pc.dim("  Optimizing prompt..."));
  const interval = setInterval(() => {
    process.stderr.write("\r" + pc.dim(`  ${frames[i]} Optimizing prompt...`));
    i = (i + 1) % frames.length;
  }, 80);
  return () => {
    clearInterval(interval);
    process.stderr.write("\r" + " ".repeat(30) + "\r");
  };
}
