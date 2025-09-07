import React from 'react'
import { Heart } from 'lucide-react'

const ProductCard = ({ product }) => {
    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) => (
            <div
                key={i}
                className={`w-3 h-3 ${i < rating ? 'bg-yellow-400' : 'bg-gray-300'}`}
            />
        ))
    }

    return (
        <div className="bg-white product-card relative">
            {/* Product Image */}
            <div className="relative">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-80 object-cover bg-gray-200"
                />

                {/* Offer Tag */}
                {product.tag && (
                    <div className="absolute top-8 left-0 bg-custom-accent-red text-white px-3 py-1 rounded-r-2xl">
                        <span className="text-base font-medium">{product.tag}</span>
                    </div>
                )}

                {/* Wishlist Icon */}
                <button className="absolute top-6 right-6 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors">
                    <Heart className="w-6 h-6 text-custom-dark-gray" />
                </button>
            </div>

            {/* Product Details */}
            <div className="p-3 space-y-1">
                <h3 className="text-base font-medium text-custom-dark-gray">{product.name}</h3>

                {/* Price */}
                <div className="flex items-center space-x-3">
                    <span className="text-xl font-semibold text-custom-dark-gray">₹ {product.price}</span>
                    {product.originalPrice && (
                        <span className="text-base font-medium text-custom-light-gray line-through">
              ₹ {product.originalPrice}
            </span>
                    )}
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                        {renderStars(product.rating)}
                    </div>
                    <span className="text-xs text-custom-dark-gray">({product.reviews})</span>
                </div>
            </div>

            {/* Add to Cart Button */}
            <button className="w-full bg-custom-pink text-white font-medium py-3 text-lg hover:bg-custom-accent-red transition-colors">
                Add to Cart
            </button>
        </div>
    )
}

export default ProductCard