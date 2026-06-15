using com.liamwalker.incidents as my from '../db/schema';

/** OData V4 service exposing the Incidents domain. */
service IncidentService @(path: '/incidents') {

  @odata.draft.enabled
  @cds.redirection.target
  entity Incidents as projection on my.Incidents
    actions {
      /** Transition this Incident to status 'Submitted'. */
      action submit() returns Incidents;
    };

  entity IncidentItems as projection on my.IncidentItems;

  /** Read-only aggregate view of open items. */
  @readonly
  entity OpenIncidents as projection on my.Incidents where status = 'Open';
}