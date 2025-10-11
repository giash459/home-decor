import React from 'react';
import { Link, useLoaderData } from 'react-router';
import ProductCart from '../Components/ProductCart';
import useProducts from '../Hooks/useProducts';

const Home = () => {
    // const products = useLoaderData();
    // console.log(products);
    // const data = useProducts();
    // console.log(data);
    const { products, loading, error } = useProducts();
    const featuredProducts = products.slice(0, 6)
    return (
        <div>
            <div className='flex justify-between items-center py-5'>
                <h1 className='text-3xl font-semibold'>Featured Products</h1>
                <Link className='btn btn-outline' to='/products'>See All Products</Link>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                {
                    featuredProducts.map(product => (
                        <ProductCart key={product.id} product={product}></ProductCart>
                    ))
                }
            </div>
        </div>
    );
};

export default Home;