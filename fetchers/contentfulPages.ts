import { client } from "@/lib/contentful";


export async function getPages() {
  const response = await client.getEntries({
    content_type: "page",
  });

  return response.items.map((item) => ({
    id: item.sys.id,
    ...item.fields,
  }));
}

export async function getPage(slug: string) {
  const response = await client.getEntries({
    content_type: "page",
    "fields.slug": slug,
    limit: 1,
  });

  return response.items[0] ?? null;
}