export { PaymentProcessor, Stripe, ApplePay };
class PaymentProcessor {
  pay(amount) {
    throw new Error("Method Could not be implemented");
  }
}

class Stripe extends PaymentProcessor {
  pay(amount) {
    console.log(`You have paid ${amount}$ using Stripe`);
  }
}

class ApplePay extends PaymentProcessor {
  pay(amount) {
    console.log(`You have paid ${amount}$ using Apple Pay`);
  }
}
