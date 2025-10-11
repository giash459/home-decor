import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import Products from "../Pages/Products";
import MainLayout from "../Layouts/MainLayout";
import { Component } from "react";
import ErrorPage from "../Pages/ErrorPage";
import Wishlist from "../Pages/Wishlist";
import ProductDetails from "../Pages/ProductDetails";

const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                index: true,
                Component: Home,
                loader: () => fetch('./furnitureData.json')
            },
            {
                path: '/products',
                Component: Products
            },
            {
                path: '/wishlist',
                Component: Wishlist
            },
            {
                path: '/product/:id',
                Component: ProductDetails
            }
        ],
    }
])

export default router;