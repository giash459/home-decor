import React from 'react';
import { Link } from 'react-router';

const ProductCart = ({ product }) => {
    const { name, image, price, category, id } = product;
    return (
        <div className="card bg-base-100 shadow-sm border hover:scale-105 transition ease-in-out">
            <figure className='h-48 overflow-hidden'>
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
                    <Link to={`/product/${id}`} className="btn btn-outline">
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProductCart;;