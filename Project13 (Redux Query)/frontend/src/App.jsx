import React, { useState } from 'react';
import { useGetPostsQuery } from './features/api/apiSlice';

function App() {
  const [page, setPage] = useState(1);
  const limit = 25;

  // Pass page & limit as an object to RTK Query
  const { data, error, isLoading } = useGetPostsQuery({ page, limit });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Something went wrong!</p>;

  const businesses = data?.data || [];
  const pagination = data?.meta?.pagination || {};
  const totalPages = pagination.pageCount || 1;

  // Dynamic page buttons (sliding window)
  const visiblePages = 5;
  let startPage = Math.max(1, page - Math.floor(visiblePages / 2));
  let endPage = Math.min(totalPages, startPage + visiblePages - 1);
  if (endPage - startPage < visiblePages - 1) {
    startPage = Math.max(1, endPage - visiblePages + 1);
  }
  const pageNumbers = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Business Names</h1>
      <ol>
        {businesses.map((b) => (
          <li key={b.id}>{b.bussinessname || 'No Name'}</li>
        ))}
      </ol>

      <div style={{ marginTop: '20px', display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
        <button onClick={() => setPage(1)} disabled={page === 1}>
          First
        </button>
        <button onClick={() => setPage((prev) => Math.max(prev - 1, 1))} disabled={page === 1}>
          Previous
        </button>

        {pageNumbers.map((num) => (
          <button
            key={num}
            onClick={() => setPage(num)}
            style={{
              fontWeight: page === num ? 'bold' : 'normal',
              backgroundColor: page === num ? '#007bff' : '#fff',
              color: page === num ? '#fff' : '#000',
              border: '1px solid #ccc',
              padding: '5px 10px',
              borderRadius: '5px',
              cursor: 'pointer',
            }}
          >
            {num}
          </button>
        ))}

        <button onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))} disabled={page === totalPages}>
          Next
        </button>
        <button onClick={() => setPage(totalPages)} disabled={page === totalPages}>
          Last
        </button>
      </div>
    </div>
  );
}

export default App;
