const cds = require('@sap/cds');

module.exports = class SalesOrderService extends cds.ApplicationService {
  init() {
    const { SalesOrders } = this.entities;

    // Validation: amount must not be negative.
    this.before(['CREATE', 'UPDATE'], SalesOrders, (req) => {
      const { amount } = req.data;
      if (amount != null && amount < 0) {
        req.error(400, 'Amount must not be negative', 'amount');
      }
    });

    // Bound action: submit a SalesOrder.
    this.on('submit', SalesOrders, async (req) => {
      const id = req.params[req.params.length - 1];
      await UPDATE(SalesOrders, id).with({ status: 'Submitted' });
      return SELECT.one.from(SalesOrders, id);
    });

    return super.init();
  }
};