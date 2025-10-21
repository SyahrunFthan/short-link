export interface Option {
  key?: string | number;
  label: string;
  value: string | number;
}
export interface Items {
  title?: string;
  levels?: number[];
  items?: Menus[];
}

export interface Menus {
  key: string;
  icon: JSX.Element;
  label: string;
  path: string;
  levels?: number[];
}

export interface QueryParams {
  pageSize: number;
  current: number;
  filters?: Record<string, string>;
  search?: string;
  id?: string;
}
