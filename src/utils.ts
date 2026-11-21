import path from "node:path";

import fs from "fs-extra";
import pc from "picocolors";

export class UserCancelledError extends Error {
  constructor() {
    super("Операция отменена пользователем.");
    this.name = "UserCancelledError";
  }
}

export function validateProjectName(name: string, cwd = process.cwd()): true | string {
  if (!name) {
    return "Название проекта не может быть пустым.";
  }

  if (!/^[a-z0-9-]+$/.test(name)) {
    return "Используйте только строчные латинские буквы, цифры и дефис.";
  }

  if (fs.existsSync(path.resolve(cwd, name))) {
    return `Папка ${name} уже существует.`;
  }

  return true;
}

export function errorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return String(error);
}

export function logError(message: string): void {
  console.error(pc.red(`Ошибка: ${message}`));
}
