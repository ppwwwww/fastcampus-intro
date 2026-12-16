import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    // tsconfig의 경로 별칭(@/* → src/*)을 테스트에서도 그대로 쓴다.
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    // API·DB 테스트는 Node 환경에서 실행한다.
    // (화면 컴포넌트 테스트는 파일 맨 위에 `// @vitest-environment jsdom` 을 적는다.)
    environment: "node",
    globalSetup: ["./vitest.global-setup.ts"],
    setupFiles: ["./vitest.setup.ts"],
    // SQLite 파일 잠금을 피하기 위해 테스트 파일을 순차 실행한다.
    fileParallelism: false,
    include: ["src/**/*.test.{ts,tsx}"],
    passWithNoTests: true,
  },
});
