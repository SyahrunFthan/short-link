import type { Dispatch, SetStateAction } from "react";
import type { NavigateFunction } from "react-router-dom";

export function isStrictStringNumber(value: string): boolean {
  return /^[+-]?(\d+(\.\d+)?|\.\d+)$/.test(value.trim());
}

interface OptionTab {
  key: string;
  setActiveTab: Dispatch<SetStateAction<string>>;
  navigate: NavigateFunction;
}

export const initTabChangeHandler = ({ key, setActiveTab, navigate }: OptionTab) => {
  const query = new URLSearchParams();
  query.set("tab", String(key));
  setActiveTab(key);
  navigate({ search: query.toString() });
};
