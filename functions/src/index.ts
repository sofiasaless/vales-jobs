import * as functions from "firebase-functions/v2";
import { SendNotificationService } from "./services/notifications/sendNotification.service";
import { CreateEmployeePaymentNotificationService } from "./services/notifications/paymentDueDay/createEmployeePaymentNotification.service";
import { CreateAvaliableInvoiceNotificationService } from "./services/notifications/availableInvoice/createAvaliableInvoiceNotification.service";
import { CreateInvoiceService } from "./services/notifications/availableInvoice/createInvoice.service";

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

const runCreateAvaliableInvoiceAndNotification = async () => {
  const createAvaliableInvoice = new CreateInvoiceService();
  const enterprises = await createAvaliableInvoice.execute();

  const createNotificationsService = new CreateAvaliableInvoiceNotificationService();
  const notifications = await createNotificationsService.execute(enterprises);

  const sendNotificationsService = new SendNotificationService();
  await sendNotificationsService.execute(notifications);
};

export const availableInvoiceNotification = functions.scheduler.onSchedule(
  {
    schedule: "every day 15:00",
    timeZone: "America/Sao_Paulo",
  },
  async () => {
    await runCreateAvaliableInvoiceAndNotification();
  },
);
