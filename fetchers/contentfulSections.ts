import { client } from "@/lib/contentful";


export async function getSections() {
  const response = await client.getEntries({
    content_type: "section",
  });

  return response.items.map((item) => ({
    id: item.sys.id,
    ...item.fields,
  }));
}

export async function getSection(sectionName: string) {
  const response = await client.getEntries({
    content_type: "section",
    "fields.sectionName": sectionName,
    limit: 1,
  });

  return response.items[0] ?? null;
}