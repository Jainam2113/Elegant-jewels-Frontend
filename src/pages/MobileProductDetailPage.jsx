import React, { useState } from 'react'
import MobileHeader from '../components/Mobile/MobileHeader'
import MobileProductImage from '../components/Mobile/MobileProductImage'
import MobileProductInfo from '../components/Mobile/MobileProductInfo'
import MobileProductSections from '../components/Mobile/MobileProductSections'
import MobileReviews from '../components/Mobile/MobileReviews'
import MobileSimilarProducts from '../components/Mobile/MobileSimilarProducts'
import MobileFooter from '../components/Mobile/MobileFooter'
import MobileSidebar from '../components/Mobile/MobileSidebar'

const MobileProductDetailPage = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false)

    return (
        <div className="w-full max-w-[430px] mx-auto bg-white relative">
            {/* Mobile Header */}
            <MobileHeader setSidebarOpen={setSidebarOpen} />

            {/* Mobile Sidebar */}
            <MobileSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

            {/* Product Image Section */}
            <MobileProductImage />

            {/* Product Information */}
            <MobileProductInfo />

            {/* Product Sections */}
            <MobileProductSections />

            {/* Customer Reviews */}
            <MobileReviews />

            {/* Similar Products */}
            <MobileSimilarProducts />

            {/* Footer */}
            <MobileFooter />
        </div>
    )
}

export default MobileProductDetailPage