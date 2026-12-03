function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function submitEnquiry(
  payload: Record<string, string>,
): Promise<void> {
  let response: Response;
  try {
    response = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(
      "We could not reach the submission service. Check your connection and try again.",
    );
  }

  if (response.ok) return;

  let result: unknown;
  try {
    result = await response.json();
  } catch {
    throw new Error(
      `The submission service returned an invalid response (HTTP ${response.status}). Please try again.`,
    );
  }

  if (isRecord(result) && typeof result.error === "string") {
    throw new Error(result.error);
  }

  throw new Error(
    `Your submission could not be sent (HTTP ${response.status}). Please try again.`,
  );
}
