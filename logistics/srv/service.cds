using com.liamwalker.logistics as my from '../db/schema';

/** OData V4 service exposing the Logistics domain. */
service ConsignmentService @(path: '/logistics') {

  @odata.draft.enabled
  @cds.redirection.target
  entity Consignments as projection on my.Consignments
    actions {
      /** Transition this Consignment to status 'Submitted'. */
      action submit() returns Consignments;
    };

  entity ConsignmentItems as projection on my.ConsignmentItems;

  /** Read-only aggregate view of open items. */
  @readonly
  entity OpenConsignments as projection on my.Consignments where status = 'Open';
}