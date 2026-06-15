const cds = require('@sap/cds');

module.exports = class RequisitionService extends cds.ApplicationService {
  init() {
    const { Requisitions } = this.entities;

    // Validation: amount must not be negative.
    this.before(['CREATE', 'UPDATE'], Requisitions, (req) => {
      const { amount } = req.data;
      if (amount != null && amount < 0) {
        req.error(400, 'Amount must not be negative', 'amount');
      }
    });

    // Bound action: submit a Requisition.
    this.on('submit', Requisitions, async (req) => {
      const id = req.params[req.params.length - 1];
      await UPDATE(Requisitions, id).with({ status: 'Submitted' });
      return SELECT.one.from(Requisitions, id);
    });

    return super.init();
  }
};