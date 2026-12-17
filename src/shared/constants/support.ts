export const SUPPORT_TOPICS = ["account", "subscription", "bug", "feedback", "other"] as const;

export type SupportTopic = (typeof SUPPORT_TOPICS)[number];

export const DEFAULT_SUPPORT_TOPIC: SupportTopic = "other";

export const MAX_SUPPORT_MESSAGE_LENGTH = 5_000;
