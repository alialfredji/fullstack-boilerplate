import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";

const mode = process.argv[2] ?? "staged";
const npx = process.platform === "win32" ? "npx.cmd" : "npx";

const repoRootResult = spawnSync("git", ["rev-parse", "--show-toplevel"], {
  encoding: "utf8",
});

if (repoRootResult.status !== 0) {
  process.stderr.write(repoRootResult.stderr);
  process.exit(repoRootResult.status ?? 1);
}

const repoRoot = repoRootResult.stdout.trim();

function gitFiles(args) {
  const result = spawnSync("git", args, {
    cwd: repoRoot,
    encoding: "buffer",
  });

  if (result.status !== 0) {
    process.stderr.write(result.stderr.toString("utf8"));
    process.exit(result.status ?? 1);
  }

  return result.stdout
    .toString("utf8")
    .split("\0")
    .filter(Boolean)
    .filter((file) => existsSync(join(repoRoot, file)));
}

function runSecretlint(files) {
  if (files.length === 0) {
    process.exit(0);
  }

  const result = spawnSync(
    npx,
    ["secretlint", "--no-gitignore", "--no-glob", ...files],
    {
      cwd: repoRoot,
      stdio: "inherit",
    },
  );

  if (result.error) {
    process.stderr.write(`${result.error.message}\n`);
    process.exit(1);
  }

  process.exit(result.status ?? 1);
}

if (mode === "staged") {
  runSecretlint([
    ...new Set(
      gitFiles(["diff", "--cached", "--name-only", "--diff-filter=ACMR", "-z"]),
    ),
  ]);
}

if (mode === "all") {
  runSecretlint([
    ...new Set(
      gitFiles([
        "ls-files",
        "--cached",
        "--others",
        "--exclude-standard",
        "-z",
      ]),
    ),
  ]);
}

process.stderr.write(`Unknown secret scan mode: ${mode}\n`);
process.exit(2);
