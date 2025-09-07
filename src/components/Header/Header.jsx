import React from 'react'
import { ChevronDown } from 'lucide-react'

const Header = () => {
    return (
        <header className="w-full">
            {/* Offer Banner */}
            <div className="bg-custom-pink text-white text-center py-3">
                <p className="text-sm font-medium">
                    50% off on all items Only Limited Time Deal Offer ending in 03:34:15
                </p>
            </div>

            {/* Main Header */}
            <div className="bg-custom-light-cream px-8 lg:px-32 py-6">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <div className="text-3xl font-bold text-custom-dark-gray">
                        LOGO
                    </div>

                    {/* Navigation */}
                    <nav className="hidden lg:flex items-center space-x-7">
                        <div className="flex items-center space-x-1 text-gray-600 hover:text-custom-dark-gray cursor-pointer">
                            <span className="text-base">Collections</span>
                            <ChevronDown className="w-5 h-5" />
                        </div>
                        <div className="flex items-center space-x-1 text-gray-600 hover:text-custom-dark-gray cursor-pointer">
                            <span className="text-base">Categories</span>
                            <ChevronDown className="w-5 h-5" />
                        </div>
                        <span className="text-base text-gray-600 hover:text-custom-dark-gray cursor-pointer">Hot Picks</span>
                        <span className="text-base text-gray-600 hover:text-custom-dark-gray cursor-pointer">Gifts</span>
                        <span className="text-base text-gray-600 hover:text-custom-dark-gray cursor-pointer">Shop All</span>
                    </nav>

                    {/* Auth Buttons */}
                    <div className="flex items-center space-x-2">
                        <button className="bg-custom-light-red text-white font-bold px-6 py-2 text-lg hover:bg-custom-accent-red transition-colors">
                            LOGIN
                        </button>
                        <button className="border border-custom-light-red text-custom-light-red font-bold px-6 py-2 text-lg hover:bg-custom-light-red hover:text-white transition-colors">
                            REGISTER
                        </button>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header