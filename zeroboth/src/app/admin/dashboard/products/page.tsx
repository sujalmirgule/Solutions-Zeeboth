import { prisma } from "@/lib/prisma";
import { ProductsManagerClient } from "@/components/admin/ProductsManagerClient";

export default async function AdminProductsPage() {
  const products = await prisma.saasProduct.findMany({
    include: { blogPosts: true },
    orderBy: { id: "asc" },
  });

  return <ProductsManagerClient initialProducts={JSON.parse(JSON.stringify(products))} />;
}

