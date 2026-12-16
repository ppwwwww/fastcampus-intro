import { prisma } from "@/lib/prisma";
import type { ProductSummary } from "@/types/product";

/** 목록 카드에 필요한 필드만, id 순으로 조회한다. */
export async function getProductList(): Promise<ProductSummary[]> {
  return prisma.product.findMany({
    select: { id: true, name: true, price: true, imageUrl: true },
    orderBy: { id: "asc" },
  });
}
