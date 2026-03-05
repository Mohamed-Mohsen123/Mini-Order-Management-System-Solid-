# Project Description

This project demonstrates the implementation of the SOLID principles in a payment and notification system. It showcases how to design scalable, maintainable, and testable code by adhering to these principles. The system allows for easy extension of payment methods and notification channels without modifying existing code.

## Project Structure

```plaintext
Order
├── PaymentProcessor
│   ├── Stripe
│   ├── ApplePay
│   └── Paypal
└── Notifier
    ├── Sms
    └── Gmail
```

# SOLID Principles in Action

This project demonstrates the application of SOLID principles in a payment and notification system. Below is a structured summary of each principle, why it matters, and how applying SOLID improves scalability, maintainability, and testability in real projects.

## SOLID Principles

### 1. Single Responsibility Principle (SRP)

- **Definition**: A class should have only one reason to change, meaning it should have only one responsibility.
- **Why it matters**: Ensures that a class is focused on a single task, making it easier to understand, maintain, and test.
- **Example**:
  - `PaymentProcessor` handles payment logic.
  - `Notifier` handles notification logic.
- **Benefit**: Changes in payment logic do not affect notification logic, and vice versa.

### 2. Open/Closed Principle (OCP)

- **Definition**: Classes should be open for extension but closed for modification.
- **Why it matters**: Encourages adding new functionality without altering existing code, reducing the risk of introducing bugs.
- **Example**:
  - Adding a new payment method like `Paypal` or a new notifier like `PushNotification` without modifying existing classes.
- **Benefit**: Makes the system more scalable and adaptable to new requirements.

### 3. Liskov Substitution Principle (LSP)

- **Definition**: Subtypes must be substitutable for their base types without altering the correctness of the program.
- **Why it matters**: Ensures that derived classes extend the base class without changing its behavior.
- **Example**:
  - `Stripe` and `ApplePay` can replace `PaymentProcessor` without breaking the `Order` class.
- **Benefit**: Promotes reliable and predictable behavior in polymorphic systems.

### 4. Interface Segregation Principle (ISP)

- **Definition**: A class should not be forced to implement interfaces it does not use.
- **Why it matters**: Prevents bloated interfaces and ensures that classes only depend on what they need.
- **Example**:
  - `Notifier` and `PaymentProcessor` are separate interfaces, so classes only implement what is relevant to them.
- **Benefit**: Reduces unnecessary dependencies and improves code clarity.

### 5. Dependency Inversion Principle (DIP)

- **Definition**: High-level modules should not depend on low-level modules; both should depend on abstractions.
- **Why it matters**: Decouples high-level logic from low-level details, making the system more flexible and testable.
- **Example**:
  - `Order` depends on abstractions (`PaymentProcessor` and `Notifier`) rather than concrete implementations like `Stripe` or `Sms`.
- **Benefit**: Makes it easy to swap implementations (e.g., replace `Stripe` with `Paypal`) without changing the `Order` class.

## Benefits of Applying SOLID Principles

- **Scalability**: Adding new features (e.g., new payment methods or notifiers) is straightforward and does not require modifying existing code.
- **Maintainability**: Code is easier to understand, debug, and update due to clear separation of concerns.
- **Testability**: Decoupled components can be tested independently, leading to more reliable and robust systems.
