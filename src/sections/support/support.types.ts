export type SupportRequestStatus = "idle" | "sending" | "success" | "failed";

export interface SupportFormErrors {
	email?: "invalidEmail";
	message?: "emptyMessage";
}
