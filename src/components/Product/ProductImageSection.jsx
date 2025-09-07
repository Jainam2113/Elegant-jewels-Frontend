import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Play } from 'lucide-react'

const ProductImageSection = () => {
    const [selectedImage, setSelectedImage] = useState(0)

    const images = [
        { type: 'image', src: '/img.png', alt: 'Product main view' },
        { type: 'image', src: '/img_1.png', alt: 'Product view 1' },
        { type: 'video', src: '/img.png', alt: 'Product video' },
        { type: 'image', src: '/img_1.png', alt: 'Product view 2' },
        { type: 'image', src: '/img.png', alt: 'Product view 3' }
    ]

    return (
        <div className="flex flex-col space-y-3">
            {/* Main Image */}
            <div className="relative">
                <div className="w-full h-[619px] bg-gray-200 relative overflow-hidden">
                    <img
                        src={images[selectedImage]?.src || '/api/placeholder/651/619'}
                        alt={images[selectedImage]?.alt || 'Product image'}
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>

            {/* Thumbnail Images */}
            <div className="flex items-center space-x-3">
                {/* Left Arrow */}
                <button className="p-3 bg-gray-100 hover:bg-gray-200 transition-colors">
                    <ChevronLeft className="w-8 h-8 text-custom-dark-gray" />
                </button>

                {/* Thumbnails */}
                {images.slice(1).map((image, index) => (
                    <div
                        key={index}
                        className={`relative w-[105px] h-[110px] cursor-pointer ${
                            selectedImage === index + 1 ? 'ring-2 ring-custom-light-red' : ''
                        }`}
                        onClick={() => setSelectedImage(index + 1)}
                    >
                        <img
                            src={image.src}
                            alt={image.alt}
                            className="w-full h-full object-cover bg-gray-200"
                        />
                        {image.type === 'video' && (
                            <div className="absolute inset-0 bg-black bg-opacity-55 flex items-center justify-center">
                                <Play className="w-10 h-10 text-white fill-white" />
                            </div>
                        )}
                    </div>
                ))}

                {/* Right Arrow */}
                <button className="p-3 bg-gray-100 hover:bg-gray-200 transition-colors">
                    <ChevronRight className="w-8 h-8 text-custom-dark-gray" />
                </button>
            </div>
        </div>
    )
}

export default ProductImageSection