import React from 'react'
import { Check, ArrowLeft } from 'lucide-react'

const MobileProductSections = () => {
    const productFeatures = [
        'Material: 925 Sterling Silver',
        'Plating: 18K Gold',
        'Weight: 10grams',
        'Stone Type: Premium Jerkin'
    ]

    return (
        <div className="px-6 space-y-6">
            {/* Divider */}
            <div className="border-t border-custom-light-red" />

            {/* Back to Product Details */}
            <div className="flex items-center space-x-2">
                <ArrowLeft className="w-6 h-6 text-custom-dark-gray" />
                <span className="text-lg font-semibold text-custom-dark-gray">Product Details</span>
            </div>

            {/* Product Description */}
            <div className="space-y-3">
                <h3 className="text-base font-semibold text-black">Product Description</h3>
                <div className="space-y-2">
                    {productFeatures.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                            <Check className="w-3 h-3 text-custom-green" />
                            <span className="text-sm font-semibold text-custom-dark-gray">{feature}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Shipping */}
            <div className="space-y-3">
                <h3 className="text-base font-semibold text-black">Shipping</h3>
                <div className="flex items-center space-x-3">
                    <span className="text-sm text-custom-light-gray">Get it by 25 Sept</span>
                </div>
            </div>
        </div>
    )
}

export default MobileProductSections