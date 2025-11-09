import prisma from "app/db.server";
import { AssitantInfoModel } from "app/models/ConfigurationModels";

export async function upsertShopsAssistants(data: AssitantInfoModel) {
  await prisma.assistants.upsert({
    where: {
      shop_id_name: {
        shop_id: data.shop_id,
        name: data.name,
      },
    },
    update: {
      ...data,
    },
    create: data,
  });
}

export async function getShopsAssistants(shopId: string) {
  const shop_assistants = await prisma.assistants.findMany({
    where: { shop_id: shopId },
  });
  return shop_assistants;
}
