import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";

// Exercise the built entry point with the pipes available on a CI runner.
const cli = spawn(process.execPath, ["dist/index.js"], {
    stdio: ["pipe", "pipe", "inherit"],
    timeout: 10000,
});

let output = "";
let sentQuit = false;
cli.stdout.setEncoding("utf8");
cli.stdout.on("data", (chunk) => {
    output += chunk;
    // Wait for a reading rather than guessing how long startup takes.
    if (!sentQuit && /\d{2}:\d{2}\.\d{2}/.test(output)) {
        sentQuit = true;
        cli.stdin.write("\x03"); // Ctrl+C, keeping stdin open to rule out EOF.
    }
});

const [code, signal] = await once(cli, "close");
assert.ok(sentQuit, "The stopwatch did not print a time");
assert.equal(
    code,
    0,
    `The stopwatch exited with ${signal ?? code} after Ctrl+C`,
);
