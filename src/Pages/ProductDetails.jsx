import React from 'react';
import { useParams } from 'react-router';
import useProducts from '../Hooks/useProducts';

const ProductDetails = () => {
    const { id } = useParams();
    // console.log(id);
    const { products, loading, error } = useProducts();
    // console.log(products);
    const product = products.find(p => String(p.id) === id)
    console.log(product);
    if (loading) return <p>loading....</p>
    const { name, image, category, price } = product;

    const handleAddToWishList = () => {
        const existingList = JSON.parse(localStorage.getItem('wishlist'));
        let updatedList = [];
        if (existingList) {
            const isDuplicate = existingList.some(p => p.id === product.id)
            if (isDuplicate) return alert('Sorry vai')
            updatedList = [...existingList, product]
        } else {
            updatedList.push(product)
        }
        localStorage.setItem('wishlist', JSON.stringify(updatedList))
    }

    return (
        <div className="card bg-base-100 shadow-sm border">
            <figure className='h-80 overflow-hidden'>
                <img
                    src={image}
                    className='w-full object-cover'
                    alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{name}</h2>
                <p>Category : {category}</p>
                <p>Price : $ {price}</p>
                <div className="card-actions justify-end">
                    <button onClick={handleAddToWishList} className="btn btn-outline">
                        add to wishlist
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;