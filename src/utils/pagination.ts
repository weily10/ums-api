import { PagedResult } from '../types/pagination';

export function parsePagination(
  query: { page?: string; pageSize?: string },
  defaults = { pageSize: 10, maxPageSize: 100 }
) {
  const page = Math.max(parseInt(query.page ?? '', 10) || 1, 1);
  const pageSize = Math.min(
    Math.max(parseInt(query.pageSize ?? '', 10) || defaults.pageSize, 1),
    defaults.maxPageSize
  );
  return { page, pageSize, offset: (page - 1) * pageSize };
}

export function buildPagedResult<T>(
  data: T[],
  totalItems: number,
  page: number,
  pageSize: number
): PagedResult<T> {
  return { data, page, pageSize, totalItems, totalPages: Math.ceil(totalItems / pageSize) };
}