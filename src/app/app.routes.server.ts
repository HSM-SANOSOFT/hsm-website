import { RenderMode, ServerRoute } from '@angular/ssr';
import { publishedPaths } from './infrastructure/adapters/content-manifest';

export const serverRoutes: ServerRoute[] = publishedPaths.map(path => ({
  path: path === '/' ? '' : path.slice(1, -1),
  renderMode: RenderMode.Prerender,
}));
