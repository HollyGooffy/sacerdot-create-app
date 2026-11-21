#!/usr/bin/env node

import { Command } from "commander";
import pc from "picocolors";

import { generateProject } from "./generator.js";
import { collectAnswers } from "./prompts.js";
import { errorMessage, logError, UserCancelledError } from "./utils.js";

const program = new Command();

program
  .name("sacerdot-create-app")
  .description("Создаёт фронтенд-проект из готового шаблона")
  .version("0.1.0")
  .argument("[project-name]", "название проекта")
  .action(async (projectName?: string) => {
    try {
      const answers = await collectAnswers(projectName);
      await generateProject(answers);

      console.log(
        `\n${pc.green("✅")} Проект ${pc.bold(answers.projectName)} создан!\n\n` +
          `cd ${answers.projectName}\n` +
          "pnpm dev",
      );
    } catch (error) {
      if (error instanceof UserCancelledError) {
        process.exitCode = 130;
        return;
      }

      logError(errorMessage(error));
      process.exitCode = 1;
    }
  });

await program.parseAsync(process.argv);
