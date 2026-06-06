// features/api/apiSlice.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:1337/' }),
  endpoints: (builder) => ({
    getPosts: builder.query({
      // Strapi pagination format
      query: ({ page = 1, limit = 25 }) =>
        `api/bussiness-details?pagination[page]=${page}&pagination[pageSize]=${limit}`,
    }),
  }),
});

export const { useGetPostsQuery } = apiSlice;
