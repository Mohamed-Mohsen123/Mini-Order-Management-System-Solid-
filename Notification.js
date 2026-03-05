export { Notifier, Sms, Gmail };
class Notifier {
  notify(message) {
    throw new Error("Method Could not be implemented");
  }
}

class Sms extends Notifier {
  notify(message) {
    console.log(message);
    console.log("this notifacation is send by sms");
  }
}

class Gmail extends Notifier {
  notify(message) {
    console.log(message);
    console.log("this notifacation is send by Gmail");
  }
}
