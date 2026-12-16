// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ProductSummary } from "@/types/product";
import { GET } from "./route";

const getProductList = vi.hoisted(() => vi.fn());
vi.mock("@/server/products", () => ({ getProductList }));

const sample: ProductSummary[] = [
  { id: "1", name: "미니멀 화이트 머그컵", price: 12000, imageUrl: "/images/product-01.png" },
  { id: "2", name: "원목 도마 세트", price: 29000, imageUrl: "/images/product-02.png" },
];

describe("GET /api/products", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("조회에 성공하면", () => {
    beforeEach(() => {
      // Given: 서비스가 상품 2개를 돌려준다
      getProductList.mockResolvedValue(sample);
    });

    it("200 상태로 응답한다", async () => {
      // When
      const res = await GET();
      // Then
      expect(res.status).toBe(200);
    });

    it("products 배열에 상품 목록을 담아 응답한다", async () => {
      // When
      const res = await GET();
      // Then
      expect(await res.json()).toEqual({ products: sample });
    });
  });

  describe("조회 중 에러가 나면", () => {
    beforeEach(() => {
      // Given: DB 조회가 실패한다 (로그 출력은 테스트 화면에서 숨긴다)
      getProductList.mockRejectedValue(new Error("db down"));
      vi.spyOn(console, "error").mockImplementation(() => {});
    });

    it("500 상태로 응답한다", async () => {
      // When
      const res = await GET();
      // Then
      expect(res.status).toBe(500);
    });

    it("한글 에러 메시지를 응답한다", async () => {
      // When
      const res = await GET();
      // Then
      expect(await res.json()).toEqual({ message: "상품 목록을 불러오지 못했습니다." });
    });
  });
});
