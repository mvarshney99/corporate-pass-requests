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
- **PII Controls (`fin_nric` & `fin_nric_masked`):**
  - Format validated in before-insert/update Business Rule (`^[STFGM]\d{7}[A-Z]$`)
  - Raw `fin_nric` has `no_audit: true` and `no_text_index: true` so raw PII never leaks into `sys_audit` or text search
  - `fin_nric_masked` (`*****567A`) displays only the last 4 characters on forms, lists, and the Operations Dashboard
  - Field-level `Acl` restricts `fin_nric` `read` to active requests for `fulfiller`/`admin` and `Open` requests for owner; `write` is restricted to `admin` (while active) and owner while new/`Open`
  - **Post-Closure Auto-Wipe (v1.1):** When `pass_status` transitions to `Complete` or `Rejected`, `validateRequestBeforeSave` wipes raw `fin_nric` (`''`) while retaining `fin_nric_masked` for audit traceability
  - Raw `fin_nric` is excluded from all `List` views, `Dashboard` widgets, and `EmailNotification` payloads

## 5.1. v1.1 UX & Workflow Improvements
- Read-only `number` (`OverrideColumn` `display_read_only`) on Requests and Tasks, and read-only `pass_status` (relabelled **`Status`**) and `fin_nric_masked` enforced via UI Policy (`cpr_uip_readonly_system_fields`) rather than dictionary `read_only_option` to avoid Australia Patch 5 platform bug `PRB2037003` (`collisionDetector` NPE).
- Choice dropdowns (`dropdown_without_none` / `dropdown_with_none`) with display labels on Request Type, Status, Corporate Pass Role, Task Type, Document Type, and Verification Status.
- Single conflict-free UI Policy enforcing `corppass_role` visibility and mandatory behavior for `New`/`Change` requests (plus server-side validation).
- Approval Flow uses `trigger_strategy: 'once'` (preventing duplicate approval records/emails) and sets `active: true, state: 1` explicitly on child fulfillment tasks.
- `awaitingApprovalNotification` notifies only the requester (Approvers receive the single OOTB approval email); `sendToCreator: true` enabled on downstream notifications so single-user activation alerts fire reliably.
- Related lists configured on `x_temp3_corppass_request` Default view (`sysapproval_approver.sysapproval`, `x_temp3_corppass_task.parent`, `x_temp3_corppass_document.request`, `task_sla.task`).
- Added one-click `Complete Fulfillment Task` UI Action, `requested_for` user default, auto-generated `short_description`, and direct 1-click navigator link to the Dashboard.

## 6. Verification & Build Checklist
- Off-platform unit tests (`npm run test:unit`) validate pure logic in `src/server/corppass-logic.js`: **5/5 passed**.
- `npm run build -- --errorOnConflict` and `npm run build:ci` (`--frozenKeys --errorOnConflict`) verify Fluent types and `src/fluent/generated/keys.ts`: **passed** (`233` files generated under `dist/`, `223` XML files under `dist/app/update/`).
- Scoped ATF `Test` & `TestSuite` verify validation and New/Change/Terminate transitions on target instance post-deploy.

## 7. Deployment Details (Phase 6)
- **Date:** 2026-11-30
- **Target Instance Alias:** `demo1` (`https://temuspteltddemo1.service-now.com`, Australia Patch 5)
- **Application Scope / Sys ID:** `x_temp3_corppass` / `4bf0884be1c94249b4b9297758eeef19` (`version: 0.0.1`)
- **Command Executed:** `./node_modules/.bin/now-sdk install --auth demo1`
- **Flow Activation:** `1/1 succeeded` (`Corporate Pass Approval and Fulfillment`)
- **Rollback Context Sys ID:** `2a93bb26ebbc1710552df603dad0cd62`

## 8. Post-Deployment Validation Results (Phase 7)
- **Application (`sys_app`):** Verified (`4bf0884be1c94249b4b9297758eeef19`, `scope: x_temp3_corppass`, `version: 0.0.1`)
- **Tables (`sys_db_object`):** Verified all 3 active tables:
  - `x_temp3_corppass_request` (`2b933366ebbc1710552df603dad0cd2c`)
  - `x_temp3_corppass_task` (`4393bf26ebbc1710552df603dad0cd28`)
  - `x_temp3_corppass_document` (`0793ff26ebbc1710552df603dad0cd0e`)
- **Seeded Groups (`sys_user_group`):** Verified all 3 active groups:
  - `Corporate Pass Approvers` (`0d2d4b6f26eb4174b40c6d5e8cfdc2e8`)
  - `Corporate Pass Fulfillment Team` (`2581076634d04561b3e2db28d04571c6`)
  - `Corporate Pass Admin Team` (`81819889c10043c297b40de129eca7ad`)
- **Flow (`sys_hub_flow`):** Verified `Corporate Pass Approval and Fulfillment` (`7a1dc62276814563a6c90a802d224a42`, `active: true`, `status: published`)
- **Dashboard (`par_dashboard`):** Verified `Corporate Pass Requests Dashboard` (`17dbcbc444e348edbfd54bfd28fc5e15`, `active: true`)
- **ATF Suite & Tests (`sys_atf_test_suite`, `sys_atf_test`):** Verified `Corporate Pass Requests Regression Suite` (`5bb297133c0b42d585432b8f692d98a9`, `active: true`) and all 3 active tests.
- **Automated Suite Execution (`now-sdk cicd testsuite run`):** Blocked by instance configuration (`400: Scheduled test/suite execution is disabled` — `sys_properties` `sn_atf.schedule.enabled = false`). Outstanding action: run the suite manually from **All > Automated Test Framework > Suites** in the `demo1` UI, or enable `sn_atf.schedule.enabled = true` on `demo1` if remote CI/CD test execution is desired.

## 9. v1.1 Deployment & Post-Deployment Validation (`0.1.0`)
- **Date:** 2026-11-30
- **Target Instance Alias:** `demo1` (`https://temuspteltddemo1.service-now.com`, Australia Patch 5)
- **Version Installed:** `0.1.0` (`4bf0884be1c94249b4b9297758eeef19`)
- **Flow Activation:** `1/1 succeeded`
- **Rollback Context Sys ID:** `fc1688b6ebb85710552df603dad0cd87`
- **Verified Metadata on `demo1`:**
  - `sys_dictionary`: `request_type` (`choice=3`), `pass_status` (`column_label=Status`, `choice=3`), `corppass_role` (`choice=1`), `task_type` (`choice=3`), `fin_nric` (`attributes=no_audit=true,no_text_index=true`), `fin_nric_masked` (`FIN / NRIC (Masked)`).
  - `sys_dictionary_override`: `number` on `x_temp3_corppass_request` and `x_temp3_corppass_task` (`read_only=true`, `read_only_option=display_read_only`).
  - `sys_ui_related_list_entry`: `0: sysapproval_approver.sysapproval`, `1: x_temp3_corppass_task.parent`, `2: x_temp3_corppass_document.request`, `3: task_sla.task`.
  - `sys_ui_policy`: 4 active policies (`cpr_uip_readonly_system_fields`, `cpr_uip_role_visibility`, `cpr_uip_fin_nric_open`, `cpr_uip_lock_closed`); duplicate `cpr_uip_role_mandatory` removed.
  - `sysevent_email_action`: `Corporate Pass - Submitted for Approval` targets requester/creator only (`recipient_groups=""`), and all 6 notifications have `send_self=true`.

## 10. v1.1.1 Dashboard List Widget & Post-Submission Immutability Fixes (`0.1.1`)
- **Dashboard List Component Resolution (`src/fluent/dashboards/corppass-dashboard.now.ts`):**
  - `@servicenow/sdk@4.14.3` (`dashboard-component-resolver.js`) resolves `'list'` -> `7ff373544303121093711347efb8f23c` and does not recognize `'list-simple'`, which left literal `"list-simple"` in `par_dashboard_widget.component` and caused `"Unknown error occurred"` at runtime.
  - Switched both `Active Corporate Pass Requests` (`cpr_w_list_active_requests`) and `Supporting Documents Register` (`cpr_w_audit_docs_list`) to `component: 'list'` with OOB `dataSources`, `metrics`, `headerTitle`, `table`, `columns`, `columnLimit`, `limit`, and `filterConfigurations` properties matching Platform Analytics List (`7ff373544303121093711347efb8f23c`).
- **UI Policy Conflict Fix & Post-Submission Field Locking (`src/fluent/ui/ui-policies.now.ts`):**
  - Removed overlapping `readOnly` actions on `pass_status`, `request_type`, and `fin_nric` from `cpr_uip_lock_closed` (`order: 200`, `reverseIfFalse: true`), whose false-branch reversal previously unlocked those fields whenever `pass_status` was not `complete`/`rejected`.
  - `cpr_uip_readonly_system_fields` (`order: 50`) exclusively keeps `pass_status` (`Status`) and `fin_nric_masked` read-only.
  - `cpr_uip_fin_nric_open` (`order: 120`, `conditions: 'pass_status=open'`, `reverseIfFalse: true`) allows editing `request_type` and `fin_nric` while `Open` and automatically locks both read-only once submitted for approval (`pass_status != 'open'`).
  - `cpr_uip_lock_closed` (`order: 200`) hides raw `fin_nric` (`visible: false`) and locks the remaining form fields on `Complete`/`Rejected`.
- **Field ACL & Server-Side Immutability Enforcement (`src/fluent/security/acls.now.ts`, `src/server/corppass-logic.js`, `src/server/corppass-handlers.ts`):**
  - Restricted `cpr_req_fin_nric_write_admin_acl` condition to `pass_status=open`.
  - Added `getImmutableFieldViolation` (and unit tests) invoked in `validateRequestBeforeSave` to abort any update attempting to alter `request_type` or `fin_nric` once `previous.pass_status !== 'open'` (while permitting the automated post-closure wipe of `fin_nric` to `''` on `Complete`/`Rejected`).
- **Deployment & Post-Deployment Validation on `demo1` (`0.1.1`):**
  - **Version Installed:** `0.1.1` (`4bf0884be1c94249b4b9297758eeef19`)
  - **Flow Activation:** `1/1 succeeded`
  - **Rollback Context Sys ID:** `feb2dcfeebbc5710552df603dad0cd9a`
  - **Verified Metadata on `demo1`:**
    - `par_dashboard_widget`: `c62fb3f563be4dd1aad0a665662ca3b7` (`Active Corporate Pass Requests`) and `23d79bcfc0ee47d1b491000b2b3b7898` (`Supporting Documents Register`) both resolved to `component = 7ff373544303121093711347efb8f23c`.
    - `sys_ui_policy` & `sys_ui_policy_action`: 4 active policies and 11 conflict-free actions verified; `pass_status`, `request_type`, and `fin_nric` locked after `pass_status != 'open'`.
    - `sys_security_acl`: admin `x_temp3_corppass_request.fin_nric` write ACL (`b2c9d9de1c164e4f98f6e05026650eee`) updated to `condition = pass_status=open`.


