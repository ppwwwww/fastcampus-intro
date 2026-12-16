import { NextResponse } from "next/server";
import { getProductList } from "@/server/products";
import type { ApiErrorResponse, ProductListResponse } from "@/types/product";

/** GET /api/products — 상품 목록 (카드용 요약 정보) */
export async function GET(): Promise<
  NextResponse<ProductListResponse | ApiErrorResponse>
> {
  try {
    const products = await getProductList();
    return NextResponse.json({ products });
  } catch (error) {
    console.error("[GET /api/products]", error);
    return NextResponse.json(
      { message: "상품 목록을 불러오지 못했습니다." },
      { status: 500 },
    );
  }
}
