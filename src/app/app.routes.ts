import { Routes } from '@angular/router';
import { PublishedPage } from './features/published-page';
import { publishedPaths } from './infrastructure/adapters/content-manifest';

export const routes: Routes = [
  ...publishedPaths.map(path => ({ path: path === '/' ? '' : path.slice(1, -1), component: PublishedPage })),
];
