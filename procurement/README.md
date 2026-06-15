# cap-procurement

A **SAP Cloud Application Programming Model (CAP)** service for the **Procurement** domain.

OData V4 service over a composition of `Requisitions` and `RequisitionItems`, backed by SQLite
for local development, with sample data and a bound `submit` action.

## Model
- `db/schema.cds` - domain model (`Requisitions` 1:n `RequisitionItems`), using `cuid`/`managed` aspects
- `srv/service.cds` - `RequisitionService` at `/procurement`, draft-enabled, with a `submit` action and an `OpenRequisitions` view
- `srv/service.js` - custom handlers: non-negative-amount validation + `submit` implementation
- `db/data/*.csv` - sample data

## Run
```bash
npm install
npm run watch      # cds watch -> http://localhost:4004
```
Open http://localhost:4004 for the service index. Try the calls in `test/requests.http`.

## Build / validate
```bash
npx cds compile srv      # validate the model
npm run build            # cds build
```

> Generated as part of a batch of SAP sample apps. Domain: Procurement.