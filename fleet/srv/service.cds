using com.liamwalker.fleet as my from '../db/schema';

/** OData V4 service exposing the Fleet domain. */
service VehicleService @(path: '/fleet') {

  @odata.draft.enabled
  @cds.redirection.target
  entity Vehicles as projection on my.Vehicles
    actions {
      /** Transition this Vehicle to status 'Submitted'. */
      action submit() returns Vehicles;
    };

  entity VehicleItems as projection on my.VehicleItems;

  /** Read-only aggregate view of open items. */
  @readonly
  entity OpenVehicles as projection on my.Vehicles where status = 'Open';
}