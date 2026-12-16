import { AccountDeletionRequestStatus } from "./account-deletion.types";

export const getStatusFromResponse = (response: Response): AccountDeletionRequestStatus => {
	if (response.ok) {
		return "success";
	}

	if (response.status === 400) {
		return "invalidEmail";
	}

	return "failed";
};
