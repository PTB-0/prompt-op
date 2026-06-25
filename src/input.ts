import * as readline from "readline";
import pc from "picocolors";

export type Choice = "accept" | "reject" | "edit";

const TIMEOUT_MS = 15_000;

export function askChoice(): Promise<Choice> {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stderr,
    });

    process.stderr.write(
      "  " +
        pc.green("[Y]") +
        pc.dim("es  ") +
        pc.red("[n]") +
        pc.dim("o  ") +
        pc.cyan("[e]") +
        pc.dim("dit  ") +
        pc.dim(`(${TIMEOUT_MS / 1000}s timeout → Y): `)
    );

    const timer = setTimeout(() => {
      rl.close();
      process.stderr.write(pc.dim("Y\n"));
      resolve("accept");
    }, TIMEOUT_MS);

    rl.once("close", () => {
      clearTimeout(timer);
      resolve("accept");
    });

    rl.once("line", (line) => {
      clearTimeout(timer);
      rl.close();
      const answer = line.trim().toLowerCase();
      if (answer === "n" || answer === "no") {
        resolve("reject");
      } else if (answer === "e" || answer === "edit") {
        resolve("edit");
      } else {
        resolve("accept");
      }
    });
  });
}
