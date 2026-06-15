const cds = require('@sap/cds');

module.exports = class ExpenseService extends cds.ApplicationService {
  init() {
    const { Expenses } = this.entities;

    // Validation: amount must not be negative.
    this.before(['CREATE', 'UPDATE'], Expenses, (req) => {
      const { amount } = req.data;
      if (amount != null && amount < 0) {
        req.error(400, 'Amount must not be negative', 'amount');
      }
    });

    // Bound action: submit a Expense.
    this.on('submit', Expenses, async (req) => {
      const id = req.params[req.params.length - 1];
      await UPDATE(Expenses, id).with({ status: 'Submitted' });
      return SELECT.one.from(Expenses, id);
    });

    return super.init();
  }
};