/**
 * 상품 목록 API(GET /api/products)의 응답 타입.
 * 프론트엔드의 상품 카드(ProductCard)가 그리는 데 필요한 필드만 담는다.
 * 상세 설명(description)은 상세 화면에서만 쓰므로 목록 응답에는 포함하지 않는다.
 */
export interface ProductSummary {
  id: string; // 상세 링크 /products/[id] 에 사용
  name: string; // 카드의 상품명, 이미지 alt
  price: number; // 정수(원). 화면에서 formatPrice 로 표시
  imageUrl: string; // "/images/..." 로컬 경로
}

export interface ProductListResponse {
  products: ProductSummary[];
}

export interface ApiErrorResponse {
  message: string;
}
