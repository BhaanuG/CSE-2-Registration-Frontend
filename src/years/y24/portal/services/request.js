import { createRequest } from "@/shared/request";

/** JSON request to the y24 portal API. Throws an Error with a user-facing message. */
export const request = createRequest("y24");
