# StateScout learning workshop

Adds a travel-place trail, schematic route builder, three genuine Brandon photo clues, four museum geography activities, a consistent practice map and scale, Census region comparison, personal atlas drafts, a teacher misconception map, explicit offline pack saving, and teacher-assigned home region activities.

## Data and privacy

Student drafts and pending responses save in this browser under the selected learner profile. Sync is explicit. The server grades known questions and awards zero workshop XP; identical retries are idempotent. Teacher history is protected by the existing teacher cookie and includes the latest 2,000 workshop responses. All workshop responses remain stored. The original lesson reset only resets original lesson scores and settings; workshop history and browser drafts remain. Existing learner selection and original lesson APIs retain their prior access model.

No private trip dates or reservation details are published. Route distances are straight-line approximations, not driving directions. Region definitions use the Census Bureau four-region scheme with DC described separately. Photo assets are existing Brandon photographs. Museum locations link to the public directory and have dated source notes. Atlas review markers are self-reported adult review, not independent verification.

Offline saving caches only the offline page, static lesson assets and three photographs. Teacher APIs, class histories and authentication responses are excluded. Answers can be practiced offline and sync requires connectivity and an explicit action. Browser storage may be cleared or evicted. No claim is made that this is a cross-device backup.

## Verification

Twelve automated checks passed, including canonical grading, region membership, scale, neighbor topology, distance, photo assets, tamper resistance, retry conflicts, teacher-only assignment and offline worker privacy/fallback. TypeScript and a production build passed. A local isolated Redis fixture and browser test verified answer saving and syncing, teacher history, misconception grouping, home-region assignment, photo activity, route reasoning, atlas persistence after reload and successful offline-pack saving. Network-disconnected browser behavior was tested at worker level rather than by disabling the browser network.
