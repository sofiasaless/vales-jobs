import { CreateEmployeePaymentNotificationService } from "./services/notifications/paymentDueDay/createNotification.service";
import { SendNotificationService } from "./services/notifications/sendNotification.service";

const service = new CreateEmployeePaymentNotificationService();

const sendService = new SendNotificationService();

service
  .execute()
  .then((notifications) => {
    console.log("✅ Criação de notificações FINALIZADAS");
    sendService
      .execute(notifications)
      .then(() => {
        console.log("✅ Envio de notificações FINALIZADAS");
        process.exit(0);
      })
      .catch((err) => {
        console.error("❌ Erro ao enviar notificações:", err);
        process.exit(1);
      });
  })
  .catch((err) => {
    console.error("❌ Erro ao criar notificações:", err);
    process.exit(1);
  });
