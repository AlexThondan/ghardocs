import { createApp } from './app.js';
import { env } from './config/env.js';

const app = createApp();

// Ensure JSON parser doesn't break uploads / routes even if optional deps are missing.
app.listen(env.port, () => {
  console.log(`GharDocs API listening on http://localhost:${env.port}`);
});
