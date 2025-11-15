import { describe, expect, it } from "vitest";
import { createErrorResponse, createSuccessResponse } from "../api-response";

describe("api-response", () => {
  it("wraps successful payloads", () => {
    const result = createSuccessResponse({ ok: true }, "done");
    expect(result).toEqual({
      success: true,
      data: { ok: true },
      message: "done",
    });
  });

  it("wraps error payloads", () => {
    const result = createErrorResponse("fail");
    expect(result).toEqual({
      success: false,
      message: "fail",
      errors: undefined,
    });
  });
});
