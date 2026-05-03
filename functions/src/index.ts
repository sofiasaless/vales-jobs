import * as functions from "firebase-functions/v2";
import { CreateEmployeePaymentNotificationService } from "./services/notifications/paymentDueDay/createNotification.service";
import { SendNotificationService } from "./services/notifications/sendNotification.service";

const runEmployeePaymentNotification = async () => {
  const createNotificationsService = new CreateEmployeePaymentNotificationService();
  const notifications = await createNotificationsService.execute();
  const sendNotificationsService = new SendNotificationService();
  await sendNotificationsService.execute(notifications);
};

export const employeePaymentDayNotificationAt2355 = functions.scheduler.onSchedule(
  {
    schedule: "every day 23:55",
    timeZone: "America/Sao_Paulo",
  },
  async () => {
    await runEmployeePaymentNotification();
  },
);

export const employeePaymentDayNotificationAt22 = functions.scheduler.onSchedule(
  {
    schedule: "every day 22:00",
    timeZone: "America/Sao_Paulo",
  },
  async () => {
    await runEmployeePaymentNotification();
  },
);
