"use client";

import { useState } from "react";
import { useAccount } from "./AccountProvider";
import { filterActivity } from "../models/activity";

export default function useActivityController() {
  const { activity } = useAccount();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [source, setSource] = useState("all");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const filtered = filterActivity(activity, { query, category, source });
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pages);
  const start = (currentPage - 1) * pageSize;
  function update(setter, value) { setter(value); setPage(1); }
  function reset() { setQuery(""); setCategory("all"); setSource("all"); setPage(1); }

  return {
    query, category, source, pageSize, pages, currentPage, start,
    rows: filtered.slice(start, start + pageSize), total: filtered.length,
    totalActivity: activity.length,
    hasFilters: Boolean(query || category !== "all" || source !== "all"),
    setQuery: value => update(setQuery, value),
    setCategory: value => update(setCategory, value),
    setSource: value => update(setSource, value),
    setPageSize: value => update(setPageSize, Number(value)),
    previous: () => setPage(Math.max(1, currentPage - 1)),
    next: () => setPage(Math.min(pages, currentPage + 1)),
    reset,
  };
}
