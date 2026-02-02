import React from 'react'

const Footer = () => {
    return (
        <>
            <footer className="bg-white border-t border-gray-200 py-8">
                <div className="container mx-auto px-6 text-center">
                    <p className="text-gray-500 text-sm">© 2026 ShopVibe Inc. All rights reserved.</p>
                    <div className="flex justify-center space-x-6 mt-4">
                        <a href="#" className="text-gray-400 hover:text-indigo-600 transition">Twitter</a>
                        <a href="#" className="text-gray-400 hover:text-indigo-600 transition">Instagram</a>
                        <a href="#" className="text-gray-400 hover:text-indigo-600 transition">Contact</a>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer