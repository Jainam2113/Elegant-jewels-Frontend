import React from 'react'
import ProductCard from '../Common/ProductCard'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const TopPicksSection = () => {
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
            reviews: 4,
            tag: 'BestSeller'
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
            reviews: 4,
            tag: 'BestSeller'
        }
    ]

    return (
        <section className="py-16 bg-white">
            <div className="px-8 lg:px-32">
                <div className="flex flex-col items-center space-y-10">
                    <h2 className="text-4xl font-semibold text-custom-dark-gray text-center">Top picks for you</h2>

                    <div className="flex items-center space-x-4 w-full">
                        {/* Left Arrow */}
                        <button className="p-3 bg-custom-cream rounded-full hover:bg-gray-200 transition-colors">
                            <ChevronLeft className="w-8 h-8 text-custom-dark-gray" />
                        </button>

                        {/* Products Grid */}
                        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {products.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>

                        {/* Right Arrow */}
                        <button className="p-3 bg-custom-cream rounded-full hover:bg-gray-200 transition-colors">
                            <ChevronRight className="w-8 h-8 text-custom-dark-gray" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default TopPicksSection