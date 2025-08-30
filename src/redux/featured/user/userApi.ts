import { baseApi } from "@/redux/api/baseApi";

export interface User {
  name?: string;
  email?: string;
  status?: "Active" | "Inactive";
  joinDate?: string;
  orders?: number;
  spent?: string;
}

const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllUsers: builder.query<User[], void>({ 
      query: () => ({
        url: "/user",
        method: "GET",
      }),
      transformResponse:(response:{data:User[]})=>response.data,
    }),
    getSingleUser: builder.query<User, string>({
      query: (id) => ({
        url: `/user/${id}`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetAllUsersQuery, useGetSingleUserQuery } = userApi;
