import "dotenv/config";
import { prisma } from "../src/lib/prisma";
import { seedProducts } from "./seed-data";

// upsert 로 넣어서 여러 번 실행해도 중복 에러 없이 PRD 값으로 맞춰진다.
async function main() {
  for (const product of seedProducts) {
    await prisma.product.upsert({
      where: { id: product.id },
      update: product,
      create: product,
    });
  }
  console.log(`상품 ${seedProducts.length}개 시드 완료`);
}

main()
  .then(async () => await prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
