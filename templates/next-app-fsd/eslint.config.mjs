import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";
import boundaries from "eslint-plugin-boundaries";

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  globalIgnores([".next/**", "node_modules/**", "next-env.d.ts"]),
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: {
      boundaries,
    },
    settings: {
      "boundaries/elements": [
        { type: "app", pattern: "src/app/**" },
        { type: "screens", pattern: "src/screens/**" },
        { type: "widgets", pattern: "src/widgets/**" },
        { type: "features", pattern: "src/features/**" },
        { type: "entities", pattern: "src/entities/**" },
        { type: "shared", pattern: "src/shared/**" },
      ],
    },
    rules: {
      "boundaries/dependencies": [
        "error",
        {
          default: "disallow",
          policies: [
            {
              from: { element: { type: "app" } },
              allow: {
                to: {
                  element: {
                    types: ["app", "screens", "widgets", "features", "entities", "shared"],
                  },
                },
              },
            },
            {
              from: { element: { type: "screens" } },
              allow: {
                to: {
                  element: { types: ["screens", "widgets", "features", "entities", "shared"] },
                },
              },
            },
            {
              from: { element: { type: "widgets" } },
              allow: {
                to: { element: { types: ["widgets", "features", "entities", "shared"] } },
              },
            },
            {
              from: { element: { type: "features" } },
              allow: {
                to: { element: { types: ["features", "entities", "shared"] } },
              },
            },
            {
              from: { element: { type: "entities" } },
              allow: {
                to: { element: { types: ["entities", "shared"] } },
              },
            },
            {
              from: { element: { type: "shared" } },
              allow: { to: { element: { type: "shared" } } },
            },
          ],
        },
      ],
    },
  },
]);
