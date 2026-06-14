# TODO - GharDocs UI + Feature Updates

## Phase 1: Family login + physical safe location (functionality)
- [x] Update DB schema: add `family_name` to `users` (or new column) and add `family_storage_locations` table.
- [ ] Backend: extend `/api/auth/register` + `/api/auth/login` to accept/return `familyName`.
- [ ] Backend: add authenticated routes `GET/POST /api/physical-storage`.
- [ ] Frontend: create/replace Auth page UI for family login (family name + email + password).
- [ ] Frontend: update routing to use the new family auth route.
- [ ] Frontend: implement Settings “Physical safe location” section with load + save.


## Phase 2: Light theme + UI wiring
- [ ] Convert global theme to light (update `client/src/index.css`, tailwind colors).
- [ ] Update major pages/components to use light styles (AppShell, Landing, Dashboard, Documents, Upload, Settings, DocumentCard).
- [ ] Ensure navigation buttons/routes all work.
- [ ] Run lint/typecheck/build as available.

