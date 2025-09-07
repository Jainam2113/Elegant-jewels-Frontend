import React, { useState } from 'react'

const MobileProductImage = () => {
    const [currentImage, setCurrentImage] = useState(0)

    const images = [
        '/img.png',
        '/img_1.png',
        '/img.png',
        '/img_1.png',
        '/img.png'
    ]

    return (
        <div className="px-7 py-4">
            <div className="flex flex-col items-center space-y-4">
                {/* Main Product Image */}
                <div className="relative w-full max-w-[382px]">
                    <img
                        src={images[currentImage]}
                        alt="Product image"
                        className="w-full h-[363px] object-cover bg-gray-200"
                    />
                </div>

                {/* Image Indicators */}
                <div className="flex items-center justify-center space-x-1.5">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentImage(index)}
                            className={`rounded-full transition-all ${
                                index === currentImage
                                    ? 'w-3 h-3 bg-custom-light-red'
                                    : 'w-2 h-2 bg-gray-300'
                            }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default MobileProductImage