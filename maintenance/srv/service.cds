using com.liamwalker.maintenance as my from '../db/schema';

/** OData V4 service exposing the Maintenance domain. */
service WorkItemService @(path: '/maintenance') {

  @odata.draft.enabled
  @cds.redirection.target
  entity WorkItems as projection on my.WorkItems
    actions {
      /** Transition this WorkItem to status 'Submitted'. */
      action submit() returns WorkItems;
    };

  entity WorkItemItems as projection on my.WorkItemItems;

  /** Read-only aggregate view of open items. */
  @readonly
  entity OpenWorkItems as projection on my.WorkItems where status = 'Open';
}