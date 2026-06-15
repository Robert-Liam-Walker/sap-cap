using com.liamwalker.procurement as my from '../db/schema';

/** OData V4 service exposing the Procurement domain. */
service RequisitionService @(path: '/procurement') {

  @odata.draft.enabled
  @cds.redirection.target
  entity Requisitions as projection on my.Requisitions
    actions {
      /** Transition this Requisition to status 'Submitted'. */
      action submit() returns Requisitions;
    };

  entity RequisitionItems as projection on my.RequisitionItems;

  /** Read-only aggregate view of open items. */
  @readonly
  entity OpenRequisitions as projection on my.Requisitions where status = 'Open';
}