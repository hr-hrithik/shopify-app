import { useEffect, useState } from "react";
import type {
  ActionFunctionArgs,
  HeadersFunction,
  LoaderFunctionArgs,
} from "react-router";
import { useFetcher, useLoaderData } from "react-router";
import { useAppBridge } from "@shopify/app-bridge-react";
import { authenticate, sessionStorage } from "../shopify.server";
import { boundary } from "@shopify/shopify-app-react-router/server";
import {
  AssistantConfigurationModel,
  AssitantInfoModel,
} from "app/models/ConfigurationModels";
import prisma from "app/db.server";
import {
  getShopsAssistants,
  upsertShopsAssistants,
} from "app/prisma_crud/assistants";
import Loader from "app/components/common/Loader";
import { deepCopy } from "app/utils/helpers";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { admin, session, sessionToken, billing } =
    await authenticate.admin(request);

  const shopAssistants = await getShopsAssistants(session.id);

  console.log("================");
  console.log("admin :: ", admin);
  console.log("session :: ", session);
  console.log("sessionToken :: ", sessionToken);
  // console.log("billing :: ", billing);
  // console.log("shopAssistants :: ", shopAssistants);
  console.log("================");

  return { admin, session, sessionToken, billing, shopAssistants };
};

export const action = async ({ request, params }: ActionFunctionArgs) => {
  const { admin, session } = await authenticate.admin(request);

  const data = {
    ...Object.fromEntries(await request.formData()),
  };

  try {
    await upsertShopsAssistants(data as any);
  } catch (error) {
    console.log("ERROR IN UPSERTING SHOPPING ASSISTANT :: ", error);
  }
};

export default function Index() {
  const shopify = useAppBridge();
  const { session, shopAssistants } = useLoaderData();
  const fetcher = useFetcher<typeof action>();

  const DEFAULT_ASSISTANT_CONFIGURATION: AssistantConfigurationModel = {
    shop_id: {
      label: "shop_id",
      value: "",
      itemType: "value",
    },
    name: {
      label: "Name",
      value: "",
      itemType: "input-text",
    },
    description: {
      label: "Description",
      value: "",
      itemType: "text-area",
    },
  };

  const [assistantConfiguration, setAssistantConfiguration] =
    useState<AssistantConfigurationModel>(DEFAULT_ASSISTANT_CONFIGURATION);

  const [draftAssistantConfiguration, setDraftAssistantConfiguration] =
    useState<AssistantConfigurationModel>(DEFAULT_ASSISTANT_CONFIGURATION);

  const isLoading =
    ["loading", "submitting"].includes(fetcher.state) &&
    fetcher.formMethod === "POST";

  function validateAssistantConfiguration(
    config: AssistantConfigurationModel,
    showToast: boolean = false,
  ) {
    if (JSON.stringify(config) === JSON.stringify(assistantConfiguration)) {
      return null;
    }
    const assistantInfo: AssitantInfoModel = {
      shop_id: config?.shop_id?.value,
      name: config?.name?.value,
      description: config?.description?.value,
    };

    if (
      !(typeof assistantInfo?.shop_id === "string" && assistantInfo?.shop_id)
    ) {
      showToast && shopify.toast.show("Invalid shop id");
      return null;
    }
    if (!(typeof assistantInfo?.name === "string" && assistantInfo?.name)) {
      showToast && shopify.toast.show("Invalid assistant name");
      return null;
    }

    if (
      !(
        typeof assistantInfo?.description === "string" &&
        assistantInfo?.description
      )
    ) {
      showToast && shopify.toast.show("Invalid assistant description");
      return null;
    }

    return assistantInfo;
  }

  async function handleSave() {
    const assistantInfo = validateAssistantConfiguration(
      draftAssistantConfiguration,
      true,
    );

    if (assistantInfo) {
      fetcher.submit({ ...assistantInfo }, { method: "POST" });
    }
  }

  function handleCancel() {
    setDraftAssistantConfiguration(assistantConfiguration);
  }

  useEffect(() => {
    if (shopAssistants instanceof Array && shopAssistants?.length) {
      const shoppingAssistantsCount = shopAssistants?.length || 0;
      for (let index = 0; index < shoppingAssistantsCount; index++) {
        const assistant = shopAssistants[index];
        let assistantConfiguraiton: AssistantConfigurationModel = {
          shop_id: {
            label: "shop_id",
            value: assistant?.shop_id,
            itemType: "value",
          },
          name: {
            label: "Name",
            value: assistant?.name,
            itemType: "input-text",
          },
          description: {
            label: "Description",
            value: assistant?.description,
            itemType: "text-area",
          },
        };

        setAssistantConfiguration(deepCopy(assistantConfiguraiton));
        setDraftAssistantConfiguration(assistantConfiguraiton);
      }
    }
  }, [shopAssistants]);

  return (
    <s-page heading="Eldor-AI: Agentic commerce">
      {!!session ? (
        <s-section>
          <s-grid gap="small-100">
            <s-heading>Your assistant configuration</s-heading>

            {(
              Object.keys(
                draftAssistantConfiguration,
              ) as (keyof AssistantConfigurationModel)[]
            )?.map?.((configKey, index) => {
              const config = draftAssistantConfiguration[configKey];

              return (
                <s-grid-item key={`config-item-${index}`}>
                  {config?.itemType === "text-area" ? (
                    <s-text-area
                      label={config?.label}
                      name={config?.label}
                      value={config?.value || ""}
                      onInput={(event: any) => {
                        setDraftAssistantConfiguration((val) => ({
                          ...val,
                          [configKey]: {
                            ...val[configKey],
                            value: event?.target?.value,
                          },
                        }));
                      }}
                    />
                  ) : config?.itemType === "input-text" ? (
                    <s-text-field
                      label={config?.label}
                      name={config?.label}
                      value={config?.value || ""}
                      onInput={(event: any) => {
                        setDraftAssistantConfiguration((val) => ({
                          ...val,
                          [configKey]: {
                            ...val[configKey],
                            value: event?.target?.value,
                          },
                        }));
                      }}
                    />
                  ) : (
                    <></>
                  )}
                </s-grid-item>
              );
            })}

            {validateAssistantConfiguration(draftAssistantConfiguration) && (
              <s-button-group>
                <s-button
                  variant="primary"
                  onClick={handleSave}
                  slot="primary-action"
                >
                  Save
                </s-button>
                <s-button slot="secondary-actions" onClick={handleCancel}>
                  Cancel
                </s-button>
              </s-button-group>
            )}
          </s-grid>
        </s-section>
      ) : (
        <s-section>{/* <Loader /> */}</s-section>
      )}
    </s-page>
  );
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
