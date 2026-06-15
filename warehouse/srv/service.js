const cds = require('@sap/cds');

module.exports = class StockService extends cds.ApplicationService {
  init() {
    const { Stocks } = this.entities;

    // Validation: amount must not be negative.
    this.before(['CREATE', 'UPDATE'], Stocks, (req) => {
      const { amount } = req.data;
      if (amount != null && amount < 0) {
        req.error(400, 'Amount must not be negative', 'amount');
      }
    });

    // Bound action: submit a Stock.
    this.on('submit', Stocks, async (req) => {
      const id = req.params[req.params.length - 1];
      await UPDATE(Stocks, id).with({ status: 'Submitted' });
      return SELECT.one.from(Stocks, id);
    });

    return super.init();
  }
};