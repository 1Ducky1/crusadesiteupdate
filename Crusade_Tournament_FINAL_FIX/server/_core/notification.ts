export interface NotificationOptions {
  title: string;
  content: string;
}

export const notifyOwner = async (options: NotificationOptions) => {
  console.log(`[Notification] ${options.title}: ${options.content}`);
  return { success: true };
};
