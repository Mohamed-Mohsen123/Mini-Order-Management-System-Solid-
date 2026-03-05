export class Order {
  constructor(paymentProcessor, notifier) {
    this.paymentProcessor = paymentProcessor;
    this.notifier = notifier;
  }

  checkout(amount) {
    this.paymentProcessor.pay(amount);
    this.notifier.notify(`Your checkout of ${amount}$ has succeeded`);
  }
}
