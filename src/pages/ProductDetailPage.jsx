import React from 'react'
import Header from '../components/Header/Header'
import Breadcrumb from '../components/Breadcrumb/Breadcrumb'
import ProductImageSection from '../components/Product/ProductImageSection'
import ProductInfo from '../components/Product/ProductInfo'
import ProductSections from '../components/Product/ProductSections'
import TrendingSection from '../components/Trending/TrendingSection'
import TopPicksSection from '../components/TopPicks/TopPicksSection'
import Footer from '../components/Footer/Footer'

const ProductDetailPage = () => {
    return (
        <div className="w-full bg-white">
            {/* Header */}
            <Header />

            {/* Breadcrumb */}
            <div className="px-8 lg:px-32 py-6">
                <Breadcrumb />
            </div>

            {/* Product Detail Section */}
            <div className="px-8 lg:px-32 pb-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Product Images */}
                    <ProductImageSection />

                    {/* Product Information */}
                    <ProductInfo />
                </div>
            </div>

            {/* Additional Product Sections */}
            <div className="px-8 lg:px-32">
                <ProductSections />
            </div>

            {/* Trending Section */}
            <TrendingSection />

            {/* Top Picks Section */}
            <TopPicksSection />

            {/* Footer */}
            <Footer />
        </div>
    )
}

export default ProductDetailPage