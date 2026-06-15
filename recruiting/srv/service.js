const cds = require('@sap/cds');

module.exports = class CandidateService extends cds.ApplicationService {
  init() {
    const { Candidates } = this.entities;

    // Validation: amount must not be negative.
    this.before(['CREATE', 'UPDATE'], Candidates, (req) => {
      const { amount } = req.data;
      if (amount != null && amount < 0) {
        req.error(400, 'Amount must not be negative', 'amount');
      }
    });

    // Bound action: submit a Candidate.
    this.on('submit', Candidates, async (req) => {
      const id = req.params[req.params.length - 1];
      await UPDATE(Candidates, id).with({ status: 'Submitted' });
      return SELECT.one.from(Candidates, id);
    });

    return super.init();
  }
};