import type { ApiEntrypointDefinition } from './api-manifest';

export function apiRoute({ packageName, slug }: ApiEntrypointDefinition) {
  return `/docs/reference/api/${packageName.slice('@askrjs/'.length)}/${slug}` as const;
}
