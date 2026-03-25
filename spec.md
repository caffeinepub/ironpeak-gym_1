# IronPeak Gym

## Current State
The app has a gym website with hero, facilities, equipment, benefits, registration form, and footer sections. The footer shows hardcoded contact info (address, phone, email). The backend stores member form submissions.

## Requested Changes (Diff)

### Add
- Backend: `getContactInfo()` query and `setContactInfo(info)` update function to store gym address, phone, and email
- Frontend: Hidden admin panel (accessible via a secret URL param `?admin=1`) where the gym owner can enter and save their gym's address, phone number, and email
- Footer: Load and display contact info dynamically from backend

### Modify
- Footer contact section: Replace hardcoded address, phone, email with values fetched from backend

### Remove
- Nothing removed

## Implementation Plan
1. Add `ContactInfo` type and stable var to backend; add `getContactInfo` and `setContactInfo` functions
2. Regenerate backend.d.ts to include new functions
3. In App.tsx, fetch contact info on load and display in footer
4. Add admin panel (shown when `?admin=1` in URL) with a form to update address, phone, email
