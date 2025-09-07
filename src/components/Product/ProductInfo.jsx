import React, { useState } from 'react'
import { Star, Package, Shield, Award, Scan } from 'lucide-react'

const ProductInfo = () => {
    const [pincode, setPincode] = useState('')

    return (
        <div className="flex flex-col space-y-8">
            {/* Product Title and Rating */}
            <div className="space-y-4">
                <div className="space-y-2">
                    <h1 className="text-3xl font-medium text-custom-dark-gray">Gold-Plated Pearls Necklace</h1>
                    <h2 className="text-3xl font-semibold text-custom-light-gray">Made with 925 Silver</h2>
                </div>

                <div className="space-y-2">
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                            <div className="bg-custom-green px-2 py-1 flex items-center space-x-2">
                                <span className="text-lg font-medium text-white">4.1</span>
                                <Star className="w-4 h-4 text-white fill-white" />
                            </div>
                            <span className="text-2xl font-semibold text-custom-dark-gray">(23)</span>
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <span className="text-4xl font-semibold text-custom-dark-gray">₹ 1,600</span>
                        <span className="text-lg font-semibold text-custom-light-gray line-through">₹ 2,000</span>
                        <span className="text-2xl font-semibold text-custom-green">(20% off)</span>
                    </div>
                </div>
            </div>

            {/* Product Features */}
            <div className="space-y-5">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <Package className="w-12 h-12 text-custom-dark-gray" />
                        <span className="text-xl font-medium text-custom-dark-gray">Easy 30 Day Return</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <div className="relative w-12 h-12">
                            <Scan className="w-12 h-12 text-custom-dark-gray" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-xs font-medium text-custom-dark-gray">925</span>
                            </div>
                        </div>
                        <span className="text-xl font-medium text-custom-dark-gray">925 Silver Plating</span>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <div className="relative w-12 h-12">
                            <Shield className="w-12 h-12 text-custom-dark-gray" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-5 h-5 border-2 border-custom-dark-gray rounded-full flex items-center justify-center">
                                    <span className="text-xs font-medium text-custom-dark-gray">6</span>
                                </div>
                            </div>
                        </div>
                        <span className="text-xl font-medium text-custom-dark-gray">6- Month Warranty</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Award className="w-12 h-12 text-custom-dark-gray" />
                        <span className="text-xl font-medium text-custom-dark-gray">Premium Gold</span>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
                <button className="flex-1 border border-custom-light-red text-custom-light-red font-bold py-4 text-xl hover:bg-custom-light-red hover:text-white transition-colors">
                    ADD TO CART
                </button>
                <button className="flex-1 bg-custom-light-red text-white font-bold py-4 text-xl hover:bg-custom-accent-red transition-colors">
                    BUY NOW
                </button>
            </div>

            {/* Delivery Time */}
            <div className="space-y-3">
                <h3 className="text-xl font-semibold text-custom-dark-gray">Estimated Delivery Time</h3>
                <div className="border border-custom-light-gray p-4">
                    <div className="flex items-center justify-between">
                        <input
                            type="text"
                            placeholder="Enter Pincode"
                            value={pincode}
                            onChange={(e) => setPincode(e.target.value)}
                            className="text-lg text-custom-light-gray placeholder-custom-light-gray outline-none"
                        />
                        <button className="text-lg font-semibold text-custom-light-red hover:text-custom-accent-red">
                            Check
                        </button>
                    </div>
                </div>
            </div>

            {/* Offers */}
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <span className="text-xl font-semibold text-black">Offers</span>
                        <span className="text-lg text-custom-light-gray">2 available</span>
                    </div>
                    <button className="text-lg font-semibold text-custom-light-red hover:text-custom-accent-red">
                        Check
                    </button>
                </div>
                <p className="text-lg italic text-custom-dark-gray">Coupon can be applied at checkout</p>
            </div>
        </div>
    )
}

export default ProductInfo