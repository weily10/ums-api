export interface PagedResult<T> {
  data: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface ItemsQuery {
  page?: string;
  pageSize?: string;
  topicName?:string;
  code?:string;
}
