// @vitest-environment node
/**
 * 통합 테스트: 실제 SQLite 파일(임시) + Prisma + 라우트 핸들러.
 * DB 에 Prisma 로 저장한 데이터가 GET /api/products 응답으로 그대로 내려오는지 확인한다.
 */
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { seedProducts } from "../../../../prisma/seed-data";
import type { ProductListResponse } from "@/types/product";

const tempDir = mkdtempSync(join(tmpdir(), "products-api-"));
const migrationsDir = join(process.cwd(), "prisma", "migrations");

let body: ProductListResponse;
let status: number;
let disconnect: () => Promise<void>;

beforeAll(async () => {
  // Given: 임시 DB 파일에 마이그레이션을 적용하고, Prisma 로 PRD 상품 6개를 역순으로 저장한다
  process.env.DATABASE_URL = `file:${join(tempDir, "test.db").replace(/\\/g, "/")}`;
  const { prisma } = await import("@/lib/prisma");
  disconnect = () => prisma.$disconnect();

  const migrations = readdirSync(migrationsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
  for (const name of migrations) {
    const sql = readFileSync(join(migrationsDir, name, "migration.sql"), "utf8");
    for (const statement of sql.split(/;\s*$/m).map((s) => s.trim()).filter(Boolean)) {
      await prisma.$executeRawUnsafe(statement);
    }
  }
  await prisma.product.createMany({ data: [...seedProducts].reverse() });

  // When: 라우트 핸들러를 호출한다
  const { GET } = await import("./route");
  const res = await GET();
  status = res.status;
  body = (await res.json()) as ProductListResponse;
});

afterAll(async () => {
  await disconnect();
  rmSync(tempDir, { recursive: true, force: true });
});

describe("GET /api/products (실제 DB 연동)", () => {
  it("200 상태로 응답한다", () => {
    // Then
    expect(status).toBe(200);
  });

  it("DB 에 저장된 6개 상품이 모두 내려온다", () => {
    // Then
    expect(body.products).toHaveLength(6);
  });

  it("저장 순서와 무관하게 id 순으로 정렬되어, 카드용 필드가 PRD 값 그대로 내려온다", () => {
    // Then
    expect(body.products).toEqual(
      seedProducts.map(({ id, name, price, imageUrl }) => ({ id, name, price, imageUrl })),
    );
  });

  it("목록 응답에는 상세용 description 이 포함되지 않는다", () => {
    // Then
    expect(body.products.some((p) => "description" in p)).toBe(false);
  });
});
