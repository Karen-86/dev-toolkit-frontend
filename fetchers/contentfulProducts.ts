import { client } from "@/lib/contentful";


export async function getProducts() {
  const response = await client.getEntries({
    content_type: "product",
  });

  return response.items.map((item) => ({
    id: item.sys.id,
    ...item.fields,
  }));
}

export async function getProduct(title: string) {
  const response = await client.getEntries({
    content_type: "product",
    "fields.title": title,
    limit: 1,
  });

  return response.items[0] ?? null;
}