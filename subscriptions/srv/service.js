const cds = require('@sap/cds');

module.exports = class SubscriptionService extends cds.ApplicationService {
  init() {
    const { Subscriptions } = this.entities;

    // Validation: amount must not be negative.
    this.before(['CREATE', 'UPDATE'], Subscriptions, (req) => {
      const { amount } = req.data;
      if (amount != null && amount < 0) {
        req.error(400, 'Amount must not be negative', 'amount');
      }
    });

    // Bound action: submit a Subscription.
    this.on('submit', Subscriptions, async (req) => {
      const id = req.params[req.params.length - 1];
      await UPDATE(Subscriptions, id).with({ status: 'Submitted' });
      return SELECT.one.from(Subscriptions, id);
    });

    return super.init();
  }
};