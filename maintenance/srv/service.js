const cds = require('@sap/cds');

module.exports = class WorkItemService extends cds.ApplicationService {
  init() {
    const { WorkItems } = this.entities;

    // Validation: amount must not be negative.
    this.before(['CREATE', 'UPDATE'], WorkItems, (req) => {
      const { amount } = req.data;
      if (amount != null && amount < 0) {
        req.error(400, 'Amount must not be negative', 'amount');
      }
    });

    // Bound action: submit a WorkItem.
    this.on('submit', WorkItems, async (req) => {
      const id = req.params[req.params.length - 1];
      await UPDATE(WorkItems, id).with({ status: 'Submitted' });
      return SELECT.one.from(WorkItems, id);
    });

    return super.init();
  }
};