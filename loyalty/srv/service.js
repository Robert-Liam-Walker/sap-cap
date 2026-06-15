const cds = require('@sap/cds');

module.exports = class MemberService extends cds.ApplicationService {
  init() {
    const { Members } = this.entities;

    // Validation: amount must not be negative.
    this.before(['CREATE', 'UPDATE'], Members, (req) => {
      const { amount } = req.data;
      if (amount != null && amount < 0) {
        req.error(400, 'Amount must not be negative', 'amount');
      }
    });

    // Bound action: submit a Member.
    this.on('submit', Members, async (req) => {
      const id = req.params[req.params.length - 1];
      await UPDATE(Members, id).with({ status: 'Submitted' });
      return SELECT.one.from(Members, id);
    });

    return super.init();
  }
};