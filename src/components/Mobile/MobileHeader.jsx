import React from 'react'
import { Menu, Heart, ShoppingBag } from 'lucide-react'

const MobileHeader = ({ setSidebarOpen }) => {
    return (
        <div className="w-full max-w-[430px]">
            {/* Offer Banner */}
            <div className="bg-custom-pink text-white text-center py-2 px-36">
                <p className="text-sm font-medium">50% off on all items till 23 Jan</p>
            </div>

            {/* Main Header */}
            <div className="flex items-center justify-between px-6 py-3">
                {/* Left side - Menu + Logo */}
                <div className="flex items-center space-x-6">
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="p-1"
                    >
                        <Menu className="w-6 h-6 text-custom-dark-gray" />
                    </button>
                    <h1 className="text-lg font-bold text-black">LOGO</h1>
                </div>

                {/* Right side - Icons */}
                <div className="flex items-center space-x-4">
                    <button className="p-1">
                        <Heart className="w-6 h-6 text-custom-dark-gray" />
                    </button>
                    <button className="p-1">
                        <ShoppingBag className="w-6 h-6 text-custom-dark-gray" />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default MobileHeader