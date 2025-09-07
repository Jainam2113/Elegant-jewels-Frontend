import React, { useState, useEffect } from 'react'
import ProductDetailPage from './pages/ProductDetailPage'
import MobileProductDetailPage from './pages/MobileProductDetailPage'
import './index.css'

function App() {
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        const checkScreenSize = () => {
            setIsMobile(window.innerWidth < 768)
        }

        checkScreenSize()
        window.addEventListener('resize', checkScreenSize)

        return () => window.removeEventListener('resize', checkScreenSize)
    }, [])

    return (
        <div className="min-h-screen bg-white">
            {isMobile ? <MobileProductDetailPage /> : <ProductDetailPage />}
        </div>
    )
}

export default App