import path from "node:path";

import fs from "fs-extra";
import prompts from "prompts";

import { UserCancelledError, validateProjectName } from "./utils.js";

export const frameworks = [
  {
    title: "Next.js 16 (App Router)",
    value: "next",
    templateDir: "next-app-fsd",
  },
  {
    title: "React 19 + Vite",
    value: "react-vite",
    templateDir: "react-vite-fsd",
  },
] as const;

export type Framework = (typeof frameworks)[number];

export interface ProjectAnswers {
  projectName: string;
  framework: Framework;
  initializeGit: boolean;
}

const onCancel = (): never => {
  throw new UserCancelledError();
};

export async function collectAnswers(projectNameArgument?: string): Promise<ProjectAnswers> {
  let projectName = projectNameArgument;

  if (projectName) {
    const validationResult = validateProjectName(projectName);
    if (validationResult !== true) {
      throw new Error(validationResult);
    }
  } else {
    const nameAnswer = await prompts(
      {
        type: "text",
        name: "projectName",
        message: "Название проекта",
        validate: (value: string) => validateProjectName(value),
      },
      { onCancel },
    );
    projectName = nameAnswer.projectName as string;
  }

  const frameworkAnswer = await prompts(
    {
      type: "select",
      name: "frameworkValue",
      message: "Фреймворк",
      choices: frameworks.map((framework) => ({
        title: framework.title,
        value: framework.value,
      })),
      initial: 0,
    },
    { onCancel },
  );

  const framework = frameworks.find((item) => item.value === frameworkAnswer.frameworkValue);
  if (!framework) {
    throw new Error("Не удалось определить выбранный фреймворк.");
  }

  const gitAnswer = await prompts(
    {
      type: "confirm",
      name: "initializeGit",
      message: "Инициализировать Git?",
      initial: true,
    },
    { onCancel },
  );

  const targetDirectory = path.resolve(process.cwd(), projectName);
  if (await fs.pathExists(targetDirectory)) {
    throw new Error(`Папка ${projectName} уже существует.`);
  }

  return {
    projectName,
    framework,
    initializeGit: gitAnswer.initializeGit as boolean,
  };
}
