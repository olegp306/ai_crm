"use server";

import { revalidatePath } from "next/cache";
import { createLeadIntakeDraft, createTelegramLeadIntakeDraft } from "@app/core";
import { getWorkspaceSession } from "../../workspace-session";
import { createLeadFromIntakeDraft } from "./lead-intake-store";

export async function createManualLeadAction(formData: FormData): Promise<void> {
  const session = await getWorkspaceSession();
  const draft = createLeadIntakeDraft({
    source: "web",
    clientName: getOptionalFormValue(formData, "clientName"),
    email: getOptionalFormValue(formData, "email"),
    phone: getOptionalFormValue(formData, "phone"),
    requestType: getOptionalFormValue(formData, "requestType"),
    projectAddress: getOptionalFormValue(formData, "projectAddress"),
    bgfM2: getOptionalFormValue(formData, "bgfM2"),
    rawInput: getOptionalFormValue(formData, "rawInput")
  });

  await createLeadFromIntakeDraft({
    workspaceId: session.workspaceId,
    now: new Date(),
    draft
  });
  revalidatePath("/leads");
}

export async function createTelegramLeadAction(formData: FormData): Promise<void> {
  const session = await getWorkspaceSession();
  const draft = createTelegramLeadIntakeDraft({
    fromName: getOptionalFormValue(formData, "telegramFromName"),
    messageText: getRequiredFormValue(formData, "telegramMessageText"),
    messageUrl: getOptionalFormValue(formData, "telegramMessageUrl")
  });

  await createLeadFromIntakeDraft({
    workspaceId: session.workspaceId,
    now: new Date(),
    draft
  });
  revalidatePath("/leads");
}

function getOptionalFormValue(formData: FormData, key: string): string | null {
  const value = formData.get(key);
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function getRequiredFormValue(formData: FormData, key: string): string {
  const value = getOptionalFormValue(formData, key);
  if (!value) {
    throw new Error(`${key} is required.`);
  }

  return value;
}
