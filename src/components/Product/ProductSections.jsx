import React from 'react'
import { Check, User } from 'lucide-react'

const ProductSections = () => {
    const productFeatures = [
        'Material: 925 Sterling Silver',
        'Plating: 18K Gold',
        'Weight: 10grams',
        'Stone Type: Premium Jerkin'
    ]

    const reviews = [
        {
            name: 'Anu',
            date: '15/08/24',
            rating: 5,
            review: 'Such a gorgeous necklace. Got many compliments as well. Absolutely loved it',
            images: ['/img.png', '/img_1.png']
        },
        {
            name: 'Anu',
            date: '15/08/24',
            rating: 5,
            review: 'Looks beautiful 😻❤️❤️❤️ Go for it girls 😍💝💐 the quality is good ..',
            images: ['/img.png']
        }
    ]

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) => (
            <div
                key={i}
                className={`w-3 h-3 ${i < rating ? 'bg-yellow-400' : 'bg-gray-300'}`}
            />
        ))
    }

    return (
        <div className="lg:px-32 px-8">
            {/* Right side content for desktop layout */}
            <div className="lg:ml-auto lg:w-[624px] w-full">
                <div className="border-t border-custom-light-red pt-6 space-y-6">
                    {/* Product Description */}
                    <div className="space-y-3">
                        <h3 className="text-xl font-semibold text-black">Product Decsription</h3>
                        <div className="space-y-2">
                            {productFeatures.map((feature, index) => (
                                <div key={index} className="flex items-center space-x-3">
                                    <Check className="w-5 h-5 text-custom-green" />
                                    <span className="text-lg font-semibold text-custom-dark-gray">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Shipping */}
                    <div className="space-y-3">
                        <h3 className="text-xl font-semibold text-black">Shipping</h3>
                        <div className="flex items-center space-x-3">
                            <span className="text-lg text-custom-light-gray">Get it by 25 Sept</span>
                        </div>
                    </div>

                    {/* Customer Ratings */}
                    <div className="border-t border-custom-light-red pt-6 space-y-6">
                        <div className="space-y-3">
                            <h3 className="text-xl font-semibold text-custom-dark-gray">Customer Ratings</h3>
                            <div className="border-t border-custom-light-red" />
                        </div>

                        <div className="space-y-6">
                            {reviews.map((review, index) => (
                                <div key={index} className="space-y-4">
                                    <div className="space-y-2">
                                        <div className="flex items-center space-x-1.5">
                                            <User className="w-7 h-7 text-custom-dark-gray" />
                                            <span className="text-xl font-medium text-custom-dark-gray">{review.name}</span>
                                        </div>
                                        <p className="text-sm text-custom-light-gray">{review.date}</p>
                                        <div className="flex space-x-1">
                                            {renderStars(review.rating)}
                                        </div>
                                    </div>

                                    <p className="text-lg text-custom-dark-gray leading-relaxed">{review.review}</p>

                                    {review.images && (
                                        <div className="flex space-x-3">
                                            {review.images.map((image, imgIndex) => (
                                                <img
                                                    key={imgIndex}
                                                    src={image}
                                                    alt={`Review image ${imgIndex + 1}`}
                                                    className="w-38 h-38 object-cover bg-gray-300"
                                                />
                                            ))}
                                        </div>
                                    )}

                                    {index < reviews.length - 1 && (
                                        <div className="border-b border-custom-light-red pb-4" />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductSections