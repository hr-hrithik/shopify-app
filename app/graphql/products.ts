import { AdminGraphqlClient } from "@shopify/shopify-app-react-router/server";

export async function getAllProductsCount(db: AdminGraphqlClient) {
  const query = `{
    products (first: 250) {
    nodes {
    id
    }
    }
  }`;

  const queryResponse = await db(query);
  const products = (await queryResponse.json())?.data?.products?.nodes;
  return products?.length;
}
