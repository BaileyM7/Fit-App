import { createApp } from './app';

// TODO: Initialize config (env validation, logger, database pool, supabase client)
// TODO: Handle graceful shutdown (close DB pool, stop server)

const app = createApp();
const port = process.env.PORT || 3000;

app.listen(port, () => {
  // TODO: Replace with logger.info()
  console.log(`Gerk API server running on port ${port}`);
});
