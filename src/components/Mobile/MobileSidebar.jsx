import React from 'react'
import { Plus, Check, UserCheck } from 'lucide-react'

const MobileSidebar = ({ isOpen, setIsOpen }) => {
    const menuItems = [
        { icon: Plus, label: 'Add Account', color: 'text-white' },
        { icon: Check, label: 'Gold jewellery', color: 'text-white' },
        { icon: Check, label: 'Silver Jewellery', color: 'text-white' },
        { icon: Check, label: 'Trending Collection', color: 'text-white' },
        { icon: Check, label: 'Gifts', color: 'text-white' },
        { icon: Check, label: 'Shop by Occasion', color: 'text-white' },
        { icon: UserCheck, label: 'Login / SignUp', color: 'text-custom-dark-gray', bg: 'bg-white' }
    ]

    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div className={`fixed top-0 left-0 h-full w-[308px] bg-custom-pink transform transition-transform duration-300 z-50 ${
                isOpen ? 'translate-x-0' : '-translate-x-full'
            }`}>
                <div className="flex flex-col p-4 pt-6 space-y-3">
                    {menuItems.map((item, index) => (
                        <div
                            key={index}
                            className={`flex items-center justify-start px-3 py-3.5 border-b border-white ${
                                item.bg || ''
                            }`}
                        >
                            <div className="flex items-center space-x-2.5">
                                <item.icon className={`w-5 h-5 ${item.color}`} />
                                <span className={`text-base font-medium ${item.color}`}>
                  {item.label}
                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default MobileSidebar