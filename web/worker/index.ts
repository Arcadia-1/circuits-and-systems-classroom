/**
 * Analytics Worker, routed on <host>/api/* for both host names of the site; the pages themselves stay on Cloudflare
 * Pages. It only mounts the copyable analytics module in ../analytics (routes and Durable Object) and passes any
 * unclaimed /api/* request through to Pages.
 */
import { Hono } from 'hono';
import { registerAnalyticsRoutes } from '../analytics/routes';

export { VisitStatsDurableObject } from '../analytics/worker';

const app = new Hono<{ Bindings: Env }>();
registerAnalyticsRoutes(app);
app.notFound((c) => fetch(c.req.raw));

export default app;
