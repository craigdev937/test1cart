import { createApi, 
    fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { ICat, IData, IProd } from "../models/Interfaces";
const URL = "https://dummyjson.com";

export const ProdAPI = createApi({
    reducerPath: "ProdAPI",
    tagTypes: ["Products", "Categories"],
    baseQuery: fetchBaseQuery({ baseUrl: `${URL}` }),
    endpoints: (builder) => ({
        cat: builder.query<ICat[], void>({
            query: () => "/products/categories",
        }),
        prod: builder.query<IProd, void>({
            query: () => ({
                url: "/products",
                method: "GET"
            }),
            providesTags: ["Products"]
        }),
    })
});



