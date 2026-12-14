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
    // 컴포넌트를 그려볼 수 있도록 브라우저 비슷한 환경(jsdom)에서 실행한다.
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    // 아직 테스트 파일이 없어도 실패로 처리하지 않는다 (실습 시작 지점).
    passWithNoTests: true,
  },
});
