# Corporate Pass Requests — Architecture & Technical Design

## 1. Requirement Summary
Centralized ServiceNow scoped application to manage **New**, **Change**, and **Terminate** Corporate Pass requests with:
- Structured approval and child fulfillment task lifecycle
- Option A user activation (self-service UI Action + inbound email reply)
- Admin Team role assignment & closure
- Dedicated Approver, Fulfillment, and Admin groups
- Base PII protection for `fin_nric` (last-4 masking planned for v1.1)
- Centralized v1 Platform Analytics Dashboard, real-time native email notifications, SLAs, and audit-ready supporting document tracking

## 2. Application Identity & Scope
- **Application Name:** Corporate Pass Requests
- **Scope:** `x_temp3_corppass` (derived from `demo1` `glide.appcreator.company.code = temp3`)
- **SDK Version:** `@servicenow/sdk@4.14.3`
- **Target Platform Family:** Australia Patch 5

## 3. Data Model
| Table | Extends | Prefix | Purpose |
|---|---|---|---|
| `x_temp3_corppass_request` | `task` | `CPR` | Primary request tracking type, workflow status, beneficiary, `fin_nric`, role, and activation/role-assignment audit fields. |
| `x_temp3_corppass_task` | `task` | `CPT` | Child fulfillment task (`provision`, `modify`, `revoke`) created after approval. |
| `x_temp3_corppass_document` | — | — | Audit-ready supporting document register (`authorization_letter`, `identity_proof`, `role_matrix`, `termination_notice`, `other`) with verification stamps + native `sys_attachment`. |

## 4. State Machine Defense (7-State Model)
The user requested 5 core statuses (`Open`, `Awaiting Approval`, `Awaiting User Activation`, `Pending Role Assignment`, `Complete`) and approved adding justifiable intermediate/terminal states:
1. **`In Fulfillment`** — Added between `Awaiting Approval` and `Awaiting User Activation`. Once `Corporate Pass Approvers` approves, the request is no longer awaiting approval; it is actively waiting on the child `CPT` task with `Corporate Pass Fulfillment Team`. Distinguishing `Awaiting Approval` from `In Fulfillment` makes SLA pausing, dashboard funnels, and bottleneck reporting accurate.
2. **`Rejected`** — Added as a terminal state (`active = false`) when `Corporate Pass Approvers` rejects the request, preventing rejected requests from remaining open or indistinguishable from completed ones.

### Transitions by Request Type
- **New:** `Open` → `Awaiting Approval` → `In Fulfillment` (Child Task) → `Awaiting User Activation` → `Pending Role Assignment` → `Complete`
- **Change:** `Open` → `Awaiting Approval` → `In Fulfillment` (Child Task) → `Pending Role Assignment` *(skips User Activation because pass is already active)* → `Complete`
- **Terminate:** `Open` → `Awaiting Approval` → `In Fulfillment` (Child Task to revoke pass/roles) → `Complete` *(skips User Activation & Role Assignment)*
- **Any Rejected:** `Awaiting Approval` → `Rejected` (`active = false`)

## 5. Security & PII Design
- **Roles:** `x_temp3_corppass.requester`, `.approver`, `.fulfiller`, `.auditor`, `.admin`
- **Groups (`sys_user_group` + `sys_group_has_role`):** `Corporate Pass Approvers`, `Corporate Pass Fulfillment Team`, `Corporate Pass Admin Team`
- **PII Controls (`fin_nric`):**
  - Format validated in before-insert/update Business Rule (`^[STFGM]\d{7}[A-Z]$`)
  - Field-level `Acl` restricts `read` to `fulfiller`, `admin`, and request owner/beneficiary (blocks `approver`, `auditor`, and general users)
  - Field-level `Acl` restricts `write` to `admin` and owner only while new or `Open`
  - Excluded from all `List` views, `Dashboard` widgets, and `EmailNotification` payloads
  - **Planned v1.1:** Last-4-character masking display field (`S****567A`)

## 6. Verification & Build Checklist
- Off-platform unit tests (`npm run test:unit`) validate pure logic in `src/server/corppass-logic.js`.
- `npm run build -- --errorOnConflict` and `npm run build:ci` verify Fluent types and `src/fluent/generated/keys.ts`.
- Scoped ATF `Test` & `TestSuite` verify validation and New/Change/Terminate transitions on target instance post-deploy.
