import React from 'react'
import { ChevronRight } from 'lucide-react'

const Breadcrumb = () => {
    const breadcrumbItems = [
        { label: 'Home', href: '#' },
        { label: 'Jewellery', href: '#' },
        { label: 'Gifts', href: '#' },
        { label: 'Necklace', href: '#' },
        { label: 'Chains', href: '#' },
        { label: 'Shining Diva...', href: '#' }
    ]

    return (
        <nav className="flex items-center space-x-2 text-sm">
            {breadcrumbItems.map((item, index) => (
                <React.Fragment key={index}>
                    <div className="flex items-center space-x-1">
                        <a
                            href={item.href}
                            className="text-custom-light-gray hover:text-custom-dark-gray transition-colors"
                        >
                            {item.label}
                        </a>
                        {index < breadcrumbItems.length - 1 && (
                            <ChevronRight className="w-4 h-4 text-custom-light-gray" />
                        )}
                    </div>
                </React.Fragment>
            ))}
        </nav>
    )
}

export default Breadcrumb