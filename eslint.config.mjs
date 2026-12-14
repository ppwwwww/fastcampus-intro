import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Next.js 공식 규칙 모음("Next.js 코치")을 그대로 사용한다.
// - core-web-vitals: Next.js + React + 접근성 + 성능 관련 규칙
// - typescript: TypeScript 전용 규칙 (예: any 사용 금지 경고)
const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
