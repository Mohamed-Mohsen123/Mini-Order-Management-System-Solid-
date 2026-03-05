import { PaymentProcessor, Stripe, ApplePay } from "./Payment.js";
import { Order } from "./Oreder.js";
import { Notifier, Sms, Gmail } from "./Notification.js";

const payment1 = new Stripe();
const notifier1 = new Sms();
const order1 = new Order(payment1, notifier1);
order1.checkout(2000);

console.log("**************");

const payment2 = new ApplePay();
const notifier2 = new Gmail();
const order2 = new Order(payment2, notifier2);
order2.checkout(40000);
