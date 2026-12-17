# LocalHelp – Task Lifecycle Fix Checklist

## 1. Critical Fixes

- [ ] **Concurrent Task Acceptance:** Prevent two helpers from accepting the same task simultaneously using database transactions and row locking.
- [ ] **OTP Attempt Limit:** Restrict the number of incorrect OTP attempts.
- [ ] **OTP Input Validation:** Handle missing, empty, and incorrectly formatted OTP values.
- [ ] **Atomic Completion:** Perform OTP verification, OTP record update, and task completion within a single database transaction.
- [ ] **Atomic OTP Generation:** Ensure task status update and OTP creation happen within a single database transaction.

## 2. Business Logic Fixes

- [ ] **Task Acceptance:** Prevent helpers from accepting their own tasks if the role/business rules allow such a scenario.
- [ ] **My Accepted Tasks:** Decide how cancelled tasks should appear in the helper's task history.
- [ ] **Available Tasks:** Exclude a helper's own created tasks from their available task pool.
- [ ] **OTP Expiry:** Consistently reject expired OTPs.
- [ ] **OTP Reuse:** Prevent successfully verified OTPs from being reused.

## 3. API Improvements

- [ ] **Task Detail API:** Add an endpoint to retrieve individual task details.
- [ ] **Category API:** Add an endpoint to retrieve available task categories.
- [ ] **Task List Filtering:** Support filtering tasks by status.
- [ ] **Pagination:** Add pagination to available tasks and user task lists.
- [ ] **Response Consistency:** Standardize API success and error response structures.

## 4. Authentication and Security

- [ ] **Registration Role Validation:** Prevent users from assigning themselves arbitrary roles during registration.
- [ ] **OTP Rate Limiting:** Control repeated OTP verification requests.
- [ ] **Permission Review:** Verify authentication, role, and ownership checks across all endpoints.

## 5. Recommended Fixing Order

| Priority | Task |
|---|---|
| 1 | Concurrent task acceptance |
| 2 | OTP validation and attempt limit |
| 3 | Database transactions |
| 4 | Business logic corrections |
| 5 | API improvements |
| 6 | Security review |

## Implementation Approach

- Fix existing code instead of unnecessarily rewriting it.
- Address one issue at a time.
- Preserve the current Django function-based view approach.
- Test each fix before moving to the next one.
- Defer non-critical production improvements until the core functionality is stable.