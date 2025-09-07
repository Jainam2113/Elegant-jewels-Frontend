import React from 'react'
import { Linkedin, Facebook, Instagram } from 'lucide-react'

const Footer = () => {
    const quickLinks = [
        'Customer Reviews',
        'Our Blogs',
        'Store Locator',
        'Jewellery Care',
        'Join Us'
    ]

    const details = [
        'Shipping & Returns',
        'Privacy Policy',
        'International Shipping',
        "FAQ's and Support",
        'Terms of Service'
    ]

    return (
        <footer className="bg-gray-100 bg-opacity-68">
            <div className="border-t border-custom-accent-red">
                {/* Main Footer Content */}
                <div className="px-8 lg:px-32 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-32">
                        {/* Quick Links */}
                        <div className="space-y-4">
                            <h3 className="text-base font-semibold text-custom-accent-red">Quick Links</h3>
                            <div className="space-y-4">
                                {quickLinks.map((link, index) => (
                                    <a
                                        key={index}
                                        href="#"
                                        className="block text-base font-medium text-custom-dark-gray hover:text-custom-accent-red transition-colors"
                                    >
                                        {link}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Details */}
                        <div className="space-y-4">
                            <h3 className="text-base font-semibold text-custom-accent-red">Details</h3>
                            <div className="space-y-4">
                                {details.map((detail, index) => (
                                    <a
                                        key={index}
                                        href="#"
                                        className="block text-base font-medium text-custom-dark-gray hover:text-custom-accent-red transition-colors"
                                    >
                                        {detail}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Details (Duplicate) */}
                        <div className="space-y-4">
                            <h3 className="text-base font-semibold text-custom-accent-red">Details</h3>
                            <div className="space-y-4">
                                {details.map((detail, index) => (
                                    <a
                                        key={index}
                                        href="#"
                                        className="block text-base font-medium text-custom-dark-gray hover:text-custom-accent-red transition-colors"
                                    >
                                        {detail}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Contact Us */}
                        <div className="space-y-4">
                            <h3 className="text-base font-semibold text-custom-accent-red">Contact Us</h3>
                            <div className="space-y-4 text-base font-medium text-custom-dark-gray">
                                <p>Elegant Jewels</p>
                                <p>SF-11, Ansal Fortune Arcade, K Block,</p>
                                <p>K-27, Sector 18, Noida,</p>
                                <p>Uttar Pradesh 201301</p>
                                <p>For any suggestions, queries or complaints please contact us:</p>
                                <p>Elegantjewel Private Limited</p>
                                <p>contact@elegantjewels.com</p>
                                <p>+1 (555) 123-4567</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Social Links */}
                <div className="px-8 lg:px-32 pb-8">
                    <div className="space-y-4">
                        <p className="text-base font-medium text-custom-dark-gray">Our Social Links:</p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-7 h-7 bg-custom-accent-red hover:bg-custom-dark-gray transition-colors">
                                <Linkedin className="w-7 h-7 text-white" />
                            </a>
                            <a href="#" className="w-7 h-7 bg-custom-accent-red hover:bg-custom-dark-gray transition-colors">
                                <Facebook className="w-7 h-7 text-white" />
                            </a>
                            <a href="#" className="w-7 h-7 bg-custom-accent-red hover:bg-custom-dark-gray transition-colors">
                                <Instagram className="w-7 h-7 text-white" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="bg-custom-pink">
                    <div className="px-8 lg:px-32 py-3">
                        <p className="text-sm font-medium text-white">
                            © 2024 Elegant Jewels. All Rights Reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer