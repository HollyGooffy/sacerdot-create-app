import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { execa } from "execa";
import fs from "fs-extra";

import type { ProjectAnswers } from "./prompts.js";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function updatePackageName(targetDirectory: string, projectName: string): Promise<void> {
  const packageJsonPath = path.join(targetDirectory, "package.json");
  const packageJson = JSON.parse(await readFile(packageJsonPath, "utf8")) as Record<string, unknown>;
  packageJson.name = projectName;
  await writeFile(packageJsonPath, `${JSON.stringify(packageJson, null, 2)}\n`, "utf8");
}

async function installDependencies(targetDirectory: string): Promise<void> {
  try {
    await execa("pnpm", ["install"], {
      cwd: targetDirectory,
      stdio: "inherit",
    });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      throw new Error("Команда pnpm не найдена. Установите pnpm и повторите запуск.");
    }
    throw error;
  }
}

async function initializeGit(targetDirectory: string): Promise<void> {
  await execa("git", ["init"], { cwd: targetDirectory, stdio: "inherit" });
  await execa("git", ["add", "."], { cwd: targetDirectory, stdio: "inherit" });
  await execa("git", ["commit", "-m", "Initial commit from sacerdot-create-app"], {
    cwd: targetDirectory,
    stdio: "inherit",
  });
}

export async function generateProject(answers: ProjectAnswers): Promise<string> {
  const targetDirectory = path.resolve(process.cwd(), answers.projectName);
  const templateDirectory = path.join(packageRoot, "templates", answers.framework.templateDir);

  if (await fs.pathExists(targetDirectory)) {
    throw new Error(`Папка ${answers.projectName} уже существует.`);
  }

  if (!(await fs.pathExists(templateDirectory))) {
    throw new Error(`Шаблон ${answers.framework.templateDir} не найден.`);
  }

  await fs.copy(templateDirectory, targetDirectory, {
    filter: (source) => {
      const relativePath = path.relative(templateDirectory, source);
      const firstSegment = relativePath.split(path.sep)[0];
      return !["node_modules", ".next", "dist"].includes(firstSegment);
    },
  });

  const publishedGitignore = path.join(targetDirectory, "gitignore");
  if (await fs.pathExists(publishedGitignore)) {
    await fs.move(publishedGitignore, path.join(targetDirectory, ".gitignore"), {
      overwrite: true,
    });
  }

  await updatePackageName(targetDirectory, answers.projectName);
  await installDependencies(targetDirectory);

  if (answers.initializeGit) {
    await initializeGit(targetDirectory);
  }

  return targetDirectory;
}
