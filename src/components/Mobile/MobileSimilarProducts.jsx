import React from 'react'
import { Heart } from 'lucide-react'

const MobileSimilarProducts = () => {
    const products = [
        {
            id: 1,
            image: '/img.png',
            name: 'Rose Gold Earrings with alloy',
            price: 1999,
            originalPrice: 2999,
            rating: 4,
            reviews: 4,
            tag: 'BestSeller'
        },
        {
            id: 2,
            image: '/img_1.png',
            name: 'Rose Gold Earrings with alloy',
            price: 1999,
            originalPrice: 2999,
            rating: 4,
            reviews: 4
        },
        {
            id: 3,
            image: '/img.png',
            name: 'Rose Gold Earrings with alloy',
            price: 1999,
            originalPrice: 2999,
            rating: 4,
            reviews: 4,
            tag: 'BestSeller'
        },
        {
            id: 4,
            image: '/img_1.png',
            name: 'Rose Gold Earrings with alloy',
            price: 1999,
            originalPrice: 2999,
            rating: 4,
            reviews: 4
        },
        {
            id: 5,
            image: '/img.png',
            name: 'Rose Gold Earrings with alloy',
            price: 1999,
            originalPrice: 2999,
            rating: 4,
            reviews: 4,
            tag: 'BestSeller'
        },
        {
            id: 6,
            image: '/img_1.png',
            name: 'Rose Gold Earrings with alloy',
            price: 1999,
            originalPrice: 2999,
            rating: 4,
            reviews: 4
        }
    ]

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) => (
            <div
                key={i}
                className={`w-2 h-2 ${i < rating ? 'bg-yellow-400' : 'bg-gray-300'}`}
            />
        ))
    }

    const ProductCard = ({ product }) => (
        <div className="w-1/2">
            <div className="bg-white relative">
                {/* Product Image */}
                <div className="relative">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-cover bg-gray-200"
                    />

                    {/* Offer Tag */}
                    {product.tag && (
                        <div className="absolute top-5 left-0 bg-custom-accent-red text-white px-2 py-0.5 rounded-r-lg">
                            <span className="text-xs font-medium">{product.tag}</span>
                        </div>
                    )}

                    {/* Wishlist Icon */}
                    <button className="absolute top-4 right-4 w-6 h-6 bg-white rounded-full flex items-center justify-center">
                        <Heart className="w-4 h-4 text-custom-dark-gray" />
                    </button>
                </div>

                {/* Product Details */}
                <div className="p-2 space-y-0.5">
                    <h3 className="text-xs font-medium text-custom-dark-gray">{product.name}</h3>

                    {/* Price */}
                    <div className="flex items-center space-x-2">
                        <span className="text-base font-semibold text-custom-dark-gray">₹ {product.price}</span>
                        {product.originalPrice && (
                            <span className="text-xs font-medium text-custom-light-gray line-through">
                ₹ {product.originalPrice}
              </span>
                        )}
                    </div>

                    {/* Rating */}
                    <div className="flex items-center space-x-2">
                        <div className="flex space-x-0.5">
                            {renderStars(product.rating)}
                        </div>
                        <span className="text-xs text-custom-dark-gray">({product.reviews})</span>
                    </div>
                </div>

                {/* Add to Cart Button */}
                <button className="w-full bg-custom-pink text-white font-medium py-2 text-sm">
                    Move to Bag
                </button>
            </div>
        </div>
    )

    return (
        <div className="px-6 py-8 space-y-5">
            <h2 className="text-lg font-semibold text-custom-dark-gray text-center">You Might also like</h2>

            <div className="space-y-2">
                {/* First Row */}
                <div className="flex space-x-2">
                    <ProductCard product={products[0]} />
                    <ProductCard product={products[1]} />
                </div>

                {/* Second Row */}
                <div className="flex space-x-2">
                    <ProductCard product={products[2]} />
                    <ProductCard product={products[3]} />
                </div>

                {/* Third Row */}
                <div className="flex space-x-2">
                    <ProductCard product={products[4]} />
                    <ProductCard product={products[5]} />
                </div>
            </div>
        </div>
    )
}

export default MobileSimilarProducts