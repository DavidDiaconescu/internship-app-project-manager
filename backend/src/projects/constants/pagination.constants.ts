// pagination limits for the project list, in one place.
// the DTO validates against them and the repository clamps with them (defence in depth),
// so changing a value here updates both layers
export const MIN_PAGE = 1;
export const DEFAULT_PAGE = 1;

export const MIN_LIMIT = 1;
export const DEFAULT_LIMIT = 10;
export const MAX_LIMIT = 100;
