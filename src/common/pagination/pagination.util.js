const getPagination = (query = {}) => {
  const page = Math.max(Number(query.page || 1), 1);
  const pageSize = Math.min(Math.max(Number(query.pageSize || 20), 1), 100);
  const offset = (page - 1) * pageSize;

  return {
    page,
    pageSize,
    offset,
  };
};

const getSort = (query = {}, allowedSortFields = ["created_at"]) => {
  const sortBy = allowedSortFields.includes(query.sortBy)
    ? query.sortBy
    : "created_at";

  const sortOrder = query.sortOrder === "asc" ? "asc" : "desc";

  return {
    sortBy,
    sortOrder,
  };
};

const buildPagedResponse = (rows, total, page, pageSize) => {
  const totalRecords = Number(total || 0);
  const totalPages = Math.ceil(totalRecords / pageSize);

  return {
    items: rows,
    pagination: {
      page,
      pageSize,
      totalRecords,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
};

module.exports = {
  getPagination,
  getSort,
  buildPagedResponse,
};