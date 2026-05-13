"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { ChevronDown, ChevronsUpDown, ChevronUp } from "lucide-react";
import { useRef, useState, useMemo, useEffect } from "react";

type SortDirection = "asc" | "desc" | null;

export interface Column<T> {
  id?: string;
  key: keyof T;
  label?: string;
  sortable?: boolean;
  className?: string;
  render?: (value: unknown, row: T, index: number) => React.ReactNode;
  hidden?: boolean;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  actions?: (row: T) => React.ReactNode;
  filters?: {
    search?: string;
    [key: string]: any;
  };
  emptyMessage?: string;
  title?: string;
  sorting?: {
    sortCol: string;
    sortDir: SortDirection;
  };

  itemsPerPage?: number;
  getRowId?: (row: T) => string | number;
}

const toSnake = (str: string) =>
  str.replace(/([a-z])([A-Z])/g, "$1_$2").toLowerCase();

const formatHeader = (text: string) =>
  text
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (c) => c.toUpperCase());

export function DataTable<T>({
  data,
  columns,
  actions,
  filters,
  sorting,
  emptyMessage = "No data found",
  title,
  itemsPerPage = 10,
  getRowId = (row: T) =>
    (row as any).id || (row as any).userId || (row as any).facilityId || 0,
}: DataTableProps<T>) {
  const searchRef = useRef<HTMLInputElement>(null);
  // const [searchValue, setSearchValue] = useState("");
  const [sortCol, setSortCol] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<SortDirection>(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  useEffect(() => {
    if (sorting) {
      setSortCol(sorting.sortCol);
      setSortDir(sorting.sortDir);
    }
  }, [sorting]);

  // Client-side filtering and sorting
  const filteredAndSortedData = useMemo(() => {
    const source = data ?? [];

    let filtered = source;

    if (filters?.search?.trim()) {
      const searchLower = filters.search.toLowerCase();
      filtered = source.filter((item) =>
        columns.some((col) => {
          const value = item[col.key];
          return String(value ?? "")
            .toLowerCase()
            .includes(searchLower);
        }),
      );
    }

    if (sortCol && sortDir) {
      filtered = [...filtered].sort((a, b) => {
        const aValue = a[sortCol as keyof T];
        const bValue = b[sortCol as keyof T];

        if (aValue == null && bValue == null) return 0;
        if (aValue == null) return sortDir === "asc" ? -1 : 1;
        if (bValue == null) return sortDir === "asc" ? 1 : -1;

        // numeric sort
        if (typeof aValue === "number" && typeof bValue === "number") {
          return sortDir === "asc" ? aValue - bValue : bValue - aValue;
        }

        // fallback string sort
        const aStr = String(aValue).toLowerCase();
        const bStr = String(bValue).toLowerCase();

        return sortDir === "asc"
          ? aStr.localeCompare(bStr)
          : bStr.localeCompare(aStr);
      });
    }

    return filtered;
  }, [data, filters, sortCol, sortDir, columns]);

  // Client-side pagination
  const totalItems = filteredAndSortedData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedData.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedData, currentPage, itemsPerPage]);

  // Reset to first page when search or sort changes
  // const handleSearchChange = (value: string) => {
  //   setSearchValue(value);
  //   setCurrentPage(1);
  // };

  const handleSort = (key: string) => {
    if (sortCol !== key) {
      setSortCol(key);
      setSortDir("asc");
    } else if (sortDir === "asc") {
      setSortDir("desc");
    } else {
      setSortCol(null);
      setSortDir(null);
    }
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const SortIcon = ({ colKey }: { colKey: string }) => {
    if (sortCol !== colKey)
      return <ChevronsUpDown className="h-4 w-4 opacity-40" />;
    if (sortDir === "asc") return <ChevronUp className="h-4 w-4" />;
    return <ChevronDown className="h-4 w-4" />;
  };

  return (
    <div className="space-y-4">
      {/* <div className="flex justify-between items-center">
        {title && <h3 className="text-lg">{title}</h3>}
        {searchable && (
          <div className="flex rounded-md transition-colors ring-1 ring-border ml-auto">
            <Input
              value={searchValue}
              ref={searchRef}
              placeholder={searchPlaceholder}
              className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 rounded-r-none"
              onChange={(e) => handleSearchChange(e.target.value)}
            />
            <Button
              variant="outline"
              className="border-0 border-l rounded-l-none"
              onClick={() => handleSearchChange(searchRef.current?.value || "")}
            >
              Search
            </Button>
          </div>
        )}
      </div> */}

      {paginatedData.length === 0 ? (
        <div className="text-center text-muted-foreground py-8">
          {emptyMessage}
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              {columns
                .filter((col) => !col.hidden)
                .map((col) => (
                  <TableHead key={col.id ?? String(col.key)} className="p-0">
                    {col.sortable !== false ? (
                      <button
                        onClick={() => handleSort(String(col.key))}
                        className="flex w-full items-center gap-1 px-4 py-3 hover:bg-muted rounded"
                      >
                        {col.label ?? formatHeader(String(col.key))}
                        <SortIcon colKey={String(col.key)} />
                      </button>
                    ) : (
                      <span className="px-4 py-3 block">
                        {col.label ?? formatHeader(String(col.key))}
                      </span>
                    )}
                  </TableHead>
                ))}
              {actions && <TableHead>Action</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.map((row, rowIndex) => (
              <TableRow key={getRowId(row)}>
                {columns
                  .filter((col) => !col.hidden)
                  .map((col) => (
                    <TableCell
                      key={`${getRowId(row)}-${col.id ?? String(col.key)}`}
                      className={col.className}
                    >
                      {col.render
                        ? col.render(row[col.key], row, startIndex + rowIndex)
                        : String(row[col.key] ?? "")}
                    </TableCell>
                  ))}
                {actions && (
                  <TableCell className="flex gap-2">{actions(row)}</TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-4">
          <div className="text-sm text-muted-foreground">
            Showing {Math.min((currentPage - 1) * itemsPerPage + 1, totalItems)}{" "}
            to {Math.min(currentPage * itemsPerPage, totalItems)} of{" "}
            {totalItems} results
          </div>
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() =>
                    currentPage > 1 && handlePageChange(currentPage - 1)
                  }
                  className={
                    currentPage <= 1
                      ? "pointer-events-none opacity-50"
                      : "cursor-pointer"
                  }
                />
              </PaginationItem>

              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNumber;
                if (totalPages <= 5) {
                  pageNumber = i + 1;
                } else if (currentPage <= 3) {
                  pageNumber = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNumber = totalPages - 4 + i;
                } else {
                  pageNumber = currentPage - 2 + i;
                }

                return (
                  <PaginationItem key={pageNumber}>
                    <PaginationLink
                      onClick={() => handlePageChange(pageNumber)}
                      isActive={currentPage === pageNumber}
                      className="cursor-pointer"
                    >
                      {pageNumber}
                    </PaginationLink>
                  </PaginationItem>
                );
              })}

              <PaginationItem>
                <PaginationNext
                  onClick={() =>
                    currentPage < totalPages &&
                    handlePageChange(currentPage + 1)
                  }
                  className={
                    currentPage >= totalPages
                      ? "pointer-events-none opacity-50"
                      : "cursor-pointer"
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  );
}
