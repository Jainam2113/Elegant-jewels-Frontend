import React, { useState } from 'react'
import { Star, Package, Shield, Award, Scan } from 'lucide-react'

const MobileProductInfo = () => {
    const [pincode, setPincode] = useState('')

    return (
        <div className="px-6 pb-6 space-y-6">
            {/* Product Title and Rating */}
            <div className="space-y-2">
                <div className="space-y-2">
                    <h1 className="text-base font-medium text-custom-dark-gray">Gold-Plated Pearls Necklace</h1>
                    <h2 className="text-base font-semibold text-custom-light-gray">Made with 925 Silver</h2>
                </div>

                <div className="space-y-3">
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                            <div className="bg-custom-green px-1 py-1 flex items-center space-x-2">
                                <span className="text-sm font-medium text-white">4.1</span>
                                <Star className="w-3 h-3 text-white fill-white" />
                            </div>
                            <span className="text-sm font-semibold text-custom-dark-gray">(23)</span>
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <span className="text-2xl font-semibold text-custom-dark-gray">₹ 1,600</span>
                        <span className="text-base font-semibold text-custom-light-gray line-through">₹ 2,000</span>
                        <span className="text-lg font-semibold text-custom-green">(20% off)</span>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
                <button className="flex-1 border border-custom-light-red text-custom-light-red font-bold py-2 text-lg hover:bg-custom-light-red hover:text-white transition-colors">
                    ADD TO CART
                </button>
                <button className="flex-1 bg-custom-light-red text-white font-bold py-2 text-lg hover:bg-custom-accent-red transition-colors">
                    BUY NOW
                </button>
            </div>

            {/* Product Features */}
            <div className="space-y-4">
                <div className="flex items-center space-x-2">
                    <Package className="w-8 h-8 text-custom-dark-gray" />
                    <span className="text-base font-medium text-custom-dark-gray">Easy 30 Day Return</span>
                </div>

                <div className="flex items-center space-x-2">
                    <div className="relative w-8 h-8">
                        <Scan className="w-8 h-8 text-custom-dark-gray" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-xs font-medium text-custom-dark-gray">925</span>
                        </div>
                    </div>
                    <span className="text-base font-medium text-custom-dark-gray">925 Silver Plating</span>
                </div>

                <div className="flex items-center space-x-2">
                    <div className="relative w-8 h-8">
                        <Shield className="w-8 h-8 text-custom-dark-gray" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-4 h-4 border-2 border-custom-dark-gray rounded-full flex items-center justify-center">
                                <span className="text-xs font-medium text-custom-dark-gray">6</span>
                            </div>
                        </div>
                    </div>
                    <span className="text-base font-medium text-custom-dark-gray">6- Month Warranty</span>
                </div>

                <div className="flex items-center space-x-2">
                    <Award className="w-8 h-8 text-custom-dark-gray" />
                    <span className="text-base font-medium text-custom-dark-gray">Premium Gold</span>
                </div>
            </div>

            {/* Offers */}
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <span className="text-base font-semibold text-black">Offers</span>
                        <span className="text-sm text-custom-light-gray">2 available</span>
                    </div>
                    <button className="text-sm font-semibold text-custom-light-red hover:text-custom-accent-red">
                        Check
                    </button>
                </div>
                <p className="text-sm italic text-custom-dark-gray">Coupon can be applied at checkout</p>
            </div>

            {/* Delivery Time */}
            <div className="space-y-3">
                <h3 className="text-base font-semibold text-custom-dark-gray">Estimated Delivery Time</h3>
                <div className="border border-custom-light-gray p-4">
                    <div className="flex items-center justify-between">
                        <input
                            type="text"
                            placeholder="Enter Pincode"
                            value={pincode}
                            onChange={(e) => setPincode(e.target.value)}
                            className="text-sm text-custom-light-gray placeholder-custom-light-gray outline-none"
                        />
                        <button className="text-sm font-semibold text-custom-light-red hover:text-custom-accent-red">
                            Check
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MobileProductInfo