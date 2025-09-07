import React from 'react'
import { User } from 'lucide-react'

const MobileReviews = () => {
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
        <div className="px-6 py-6 space-y-6">
            {/* Divider */}
            <div className="border-t border-custom-light-red" />

            {/* Customer Ratings Header */}
            <div className="space-y-3">
                <h3 className="text-lg font-semibold text-custom-dark-gray">Customer Ratings</h3>
                <div className="border-t border-custom-light-red" />
            </div>

            {/* Reviews */}
            <div className="space-y-6">
                {reviews.map((review, index) => (
                    <div key={index} className="space-y-3">
                        {/* User Info */}
                        <div className="space-y-2">
                            <div className="flex items-center space-x-1.5">
                                <User className="w-6 h-6 text-custom-dark-gray" />
                                <span className="text-lg font-medium text-custom-dark-gray">{review.name}</span>
                            </div>
                            <p className="text-xs text-custom-light-gray">{review.date}</p>
                            <div className="flex space-x-1">
                                {renderStars(review.rating)}
                            </div>
                        </div>

                        {/* Review Text */}
                        <p className="text-base text-custom-dark-gray leading-relaxed">{review.review}</p>

                        {/* Review Images */}
                        {review.images && (
                            <div className="flex space-x-3">
                                {review.images.map((image, imgIndex) => (
                                    <img
                                        key={imgIndex}
                                        src={image}
                                        alt={`Review image ${imgIndex + 1}`}
                                        className="w-28 h-28 object-cover bg-gray-300"
                                    />
                                ))}
                            </div>
                        )}

                        {/* Divider between reviews */}
                        {index < reviews.length - 1 && (
                            <div className="border-b border-custom-light-red pt-3" />
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MobileReviews