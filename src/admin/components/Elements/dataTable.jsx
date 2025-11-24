// src/admin/components/Elements/dataTable.jsx
import React, { useState, useRef, useEffect } from "react";
import {
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const DataTable = ({
  columns,
  data,
  actions,
  onView,
  onEdit,
  onDelete,
  loading = false,
  striped = false,
  sortable = false,
  pagination = false,
  itemsPerPage = 10,
  currentPage = 1,
  onPageChange,
}) => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState("bottom");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const buttonRefs = useRef({});

  // Sorting logic
  const sortedData = React.useMemo(() => {
    if (!sortable) return data;

    let sortableData = [...data];

    if (sortConfig.key) {
      sortableData.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (aValue < bValue) {
          return sortConfig.direction === "asc" ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === "asc" ? 1 : -1;
        }
        return 0;
      });
    }

    return sortableData;
  }, [data, sortConfig, sortable]);

  // Pagination logic
  const paginatedData = React.useMemo(() => {
    if (!pagination) return sortedData;

    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedData.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedData, currentPage, itemsPerPage, pagination]);

  const totalPages = Math.ceil(sortedData.length / itemsPerPage);

  const requestSort = (key) => {
    if (!sortable || !key) return;

    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const toggleDropdown = (index, event) => {
    if (openDropdown === index) {
      setOpenDropdown(null);
      return;
    }

    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;

    if (spaceBelow < 200 && spaceAbove > spaceBelow) {
      setDropdownPosition("top");
    } else {
      setDropdownPosition("bottom");
    }

    setOpenDropdown(index);
  };

  useEffect(() => {
    const handleClickOutside = () => setOpenDropdown(null);
    if (openDropdown !== null) {
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [openDropdown]);

  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="p-12 text-center">
          <div className="inline-block animate-spin rounded-full h-10 w-10 border-4 border-blue-600 border-t-transparent"></div>
          <p 
            className="mt-4 text-sm font-semibold text-gray-600"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Memuat data...
          </p>
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="p-12 text-center">
          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center">
            <svg
              className="w-10 h-10 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
              />
            </svg>
          </div>
          <h3 
            className="text-base font-bold text-gray-900 mb-2"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Tidak ada data
          </h3>
          <p 
            className="text-sm text-gray-500 font-medium"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Belum ada data yang tersedia untuk ditampilkan.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-blue-50 via-cyan-50 to-blue-50 border-b-2 border-blue-200">
                {columns.map((column, index) => (
                  <th
                    key={index}
                    onClick={() =>
                      sortable && column.key && requestSort(column.key)
                    }
                    className={`px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider ${
                      sortable && column.key
                        ? "cursor-pointer hover:bg-blue-100/50 transition-colors select-none"
                        : ""
                    }`}
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    <div className="flex items-center gap-2">
                      {column.label}
                      {sortable &&
                        column.key &&
                        sortConfig.key === column.key && (
                          <span className="text-blue-600">
                            {sortConfig.direction === "asc" ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </span>
                        )}
                    </div>
                  </th>
                ))}
                {actions && (
                  <th 
                    className="px-6 py-4 text-center text-xs font-bold text-gray-700 uppercase tracking-wider"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Aksi
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedData.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className={`transition-all duration-200 hover:bg-gradient-to-r hover:from-blue-50/30 hover:to-cyan-50/30 ${
                    striped && rowIndex % 2 === 1 ? "bg-gray-50/30" : "bg-white"
                  }`}
                >
                  {columns.map((column, colIndex) => (
                    <td
                      key={colIndex}
                      className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap font-medium"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {column.render
                        ? column.render(row, rowIndex)
                        : row[column.key]}
                    </td>
                  ))}
                  {actions && (
                    <td className="px-6 py-4 text-center relative">
                      <button
                        ref={(el) => (buttonRefs.current[rowIndex] = el)}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleDropdown(rowIndex, e);
                        }}
                        className="inline-flex items-center justify-center w-9 h-9 text-gray-400 hover:text-gray-600 hover:bg-blue-50 rounded-xl transition-all duration-200"
                      >
                        <MoreVertical className="w-5 h-5" />
                      </button>

                      {openDropdown === rowIndex && (
                        <div
                          className={`absolute right-6 w-48 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50 animate-in fade-in duration-200 ${
                            dropdownPosition === "top"
                              ? "bottom-12 slide-in-from-bottom-2"
                              : "top-12 slide-in-from-top-2"
                          }`}
                        >
                          {onView && (
                            <button
                              onClick={() => {
                                onView(row);
                                setOpenDropdown(null);
                              }}
                              className="w-full px-4 py-2.5 text-left text-sm font-semibold text-gray-700 hover:bg-blue-50 hover:text-blue-700 flex items-center gap-3 transition-all group"
                              style={{ fontFamily: "'Montserrat', sans-serif" }}
                            >
                              <Eye className="w-4 h-4 group-hover:scale-110 transition-transform" />
                              Lihat Detail
                            </button>
                          )}
                          {onEdit && (
                            <button
                              onClick={() => {
                                onEdit(row);
                                setOpenDropdown(null);
                              }}
                              className="w-full px-4 py-2.5 text-left text-sm font-semibold text-gray-700 hover:bg-blue-50 hover:text-blue-700 flex items-center gap-3 transition-all group"
                              style={{ fontFamily: "'Montserrat', sans-serif" }}
                            >
                              <Edit className="w-4 h-4 group-hover:scale-110 transition-transform" />
                              Edit
                            </button>
                          )}
                          {onDelete && (
                            <button
                              onClick={() => {
                                onDelete(row);
                                setOpenDropdown(null);
                              }}
                              className="w-full px-4 py-2.5 text-left text-sm font-semibold text-red-600 hover:bg-red-50 flex items-center gap-3 transition-all border-t border-gray-100 group mt-1"
                              style={{ fontFamily: "'Montserrat', sans-serif" }}
                            >
                              <Trash2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
                              Hapus
                            </button>
                          )}
                        </div>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-white border-t border-gray-200 flex items-center justify-between flex-wrap gap-4">
          <p 
            className="text-xs text-gray-600 font-semibold"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Menampilkan{" "}
            <span className="font-bold text-gray-900">
              {pagination
                ? `${(currentPage - 1) * itemsPerPage + 1}-${Math.min(
                    currentPage * itemsPerPage,
                    sortedData.length
                  )}`
                : sortedData.length}
            </span>{" "}
            dari{" "}
            <span className="font-bold text-gray-900">{sortedData.length}</span>{" "}
            data
          </p>

          {/* Pagination */}
          {pagination && totalPages > 1 && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Sebelumnya
              </button>

              <div className="flex items-center gap-1">
                {[...Array(Math.min(5, totalPages))].map((_, i) => {
                  const pageNum = i + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => onPageChange(pageNum)}
                      className={`w-9 h-9 text-sm font-bold rounded-lg transition-all ${
                        currentPage === pageNum
                          ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/30"
                          : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                      }`}
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                {totalPages > 5 && (
                  <>
                    <span 
                      className="text-gray-500 px-2 font-bold"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      ...
                    </span>
                    <button
                      onClick={() => onPageChange(totalPages)}
                      className={`w-9 h-9 text-sm font-bold rounded-lg transition-all ${
                        currentPage === totalPages
                          ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/30"
                          : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                      }`}
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {totalPages}
                    </button>
                  </>
                )}
              </div>

              <button
                onClick={() =>
                  onPageChange(Math.min(totalPages, currentPage + 1))
                }
                disabled={currentPage === totalPages}
                className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Selanjutnya
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DataTable;
