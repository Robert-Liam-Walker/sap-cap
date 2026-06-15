using com.liamwalker.expenses as my from '../db/schema';

/** OData V4 service exposing the Expenses domain. */
service ExpenseService @(path: '/expenses') {

  @odata.draft.enabled
  @cds.redirection.target
  entity Expenses as projection on my.Expenses
    actions {
      /** Transition this Expense to status 'Submitted'. */
      action submit() returns Expenses;
    };

  entity ExpenseItems as projection on my.ExpenseItems;

  /** Read-only aggregate view of open items. */
  @readonly
  entity OpenExpenses as projection on my.Expenses where status = 'Open';
}