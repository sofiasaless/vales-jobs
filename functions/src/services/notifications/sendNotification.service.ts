import axios from "axios";
import { INotification } from "./types";

export class SendNotificationService {
  async execute(notifications: INotification[]) {
    const singleNotifications = notifications.flatMap((notification) =>
      notification.pushTokens.map((token) => ({
        to: token,
        title: notification.title,
        body: notification.description,
        sound: "default",
      })),
    );

    await axios.post("https://exp.host/--/api/v2/push/send", singleNotifications, {
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
}
