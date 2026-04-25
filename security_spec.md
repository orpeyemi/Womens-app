# Security Specification - Mother-Preneur Success Suite 2026

## 1. Data Invariants
- A `UserProfile` can only be created/read/updated by the owner (`request.auth.uid == userId`).
- A `BusinessIdea` or `PlannerTask` must belong to a specific user and only that user can access or modify it.
- `createdAt` and `userId` are immutable once set.
- All strings must have reasonable size limits to prevent resource exhaustion attacks.

## 2. The "Dirty Dozen" Payloads (Denial Expected)

1. **Identity Spoofing**: Creating a profile for another UID.
2. **Identity Spoofing (Idea)**: Saving an idea with another user's UID.
3. **Ghost Field Injection**: Adding `isAdmin: true` to a user profile.
4. **ID Poisoning**: Using a 2KB string as a document ID.
5. **PII Leak**: Attempting to read a user profile without being that user.
6. **State Shortcutting**: Updating `completed` on a task that belongs to someone else.
7. **Resource Poisoning**: Sending a 1MB string for `passions`.
8. **Immutability Breach**: Changing `userId` on an existing task.
9. **Timestamp Spoofing**: Setting `createdAt` to a date in the past instead of `request.time`.
10. **Orphaned Writes**: Creating a task without a authenticated session.
11. **Type Mismatch**: Sending a number for `kidsAges`.
12. **System Field Modification**: Attempting to modify `updatedAt` without it being the current server time.

## 3. Test Runner
I will verify these invariants in the `firestore.rules`.
