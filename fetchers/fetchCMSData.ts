// import { createClient } from "contentful";

// const client = createClient({
//   space: process.env.CONTENTFUL_SPACE_ID as string,
//   accessToken: process.env.CONTENTFUL_ACCESS_TOKEN as string,
// });

// const fetchCMSData = async () => {
//   const productRes = await client.getEntries({ content_type: "product" });
//   const pageRes = await client.getEntries({ content_type: "page" });
//   const sectionRes = await client.getEntries({ content_type: "section" });

//   console.log(pageRes)

//   const product = productRes.items.map((item) => ({
//     id: item.sys.id,
//     ...item.fields,
//   }));

//   const page = pageRes.items.map((item) => ({
//     id: item.sys.id,
//     ...item.fields,
//   }));
//   const section = sectionRes.items.map((item) => ({
//     id: item.sys.id,
//     ...item.fields,
//   }));

//   return { page, product, section };
// };


// export default fetchCMSData;
