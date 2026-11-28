import { revalidatePath, revalidateTag } from "next/cache";

/** 관리자 상품 생성·수정·삭제 후 스토어프론트 캐시 무효화 */
export function revalidateProductCaches(slug?: string) {
  revalidateTag("products", { expire: 0 });
  if (slug) {
    revalidateTag(`product:${slug}`, { expire: 0 });
    revalidatePath(`/shop/${slug}`);
  }
  revalidatePath("/shop");
  revalidatePath("/");
}
