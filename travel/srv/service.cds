using com.liamwalker.travel as my from '../db/schema';

/** OData V4 service exposing the Travel domain. */
service TripService @(path: '/travel') {

  @odata.draft.enabled
  @cds.redirection.target
  entity Trips as projection on my.Trips
    actions {
      /** Transition this Trip to status 'Submitted'. */
      action submit() returns Trips;
    };

  entity TripItems as projection on my.TripItems;

  /** Read-only aggregate view of open items. */
  @readonly
  entity OpenTrips as projection on my.Trips where status = 'Open';
}