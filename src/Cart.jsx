import React, { useState } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'

const Cart = ({ cart, setCart }) => {

    const subtotal = cart.reduce((s, i) => s + i.price, 0)
    const gst = subtotal * 0.05
    const delivery = cart.length > 0 ? 40 : 0

    const total = subtotal + gst + delivery

    

    const clearCart = () => {
        setCart([])
    }

    return (
        <>
            <div className="min-h-screen bg-gray-50 pb-12">

                <Header cart={cart} />

                <main className="container mx-auto px-4 sm:px-6 py-10">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">
                        Your Shopping Cart
                    </h2>

                    <div className="flex flex-col lg:flex-row gap-8">

                        {/* LEFT COLUMN */}
                        <div className="lg:w-2/3 space-y-4">
                            {cart.length != 0 && (
                                <div className="bg-amber-50 border border-amber-100 p-3 rounded-t-lg">
                                <span className="text-sm font-semibold text-amber-800 uppercase tracking-wider">
                                    Products You Choose
                                </span>
                            </div>
                            )}

                            {/* Product Card */}
                            {
                                cart.length === 0 ? (
                                    <div className="bg-white p-8 rounded-xl border text-center text-gray-500">
                                        Your cart is empty 🛒
                                    </div>
                                ) : cart.map((p) => {   
                                     return (
                                        <div key={ p.id } className="flex items-center bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                                            <img
                                                src={p.thumbnail}
                                                alt="Product"
                                                className="w-24 h-24 object-cover rounded-lg bg-gray-100"
                                            />

                                            <div className="ml-6 flex-grow">
                                                <div className="flex justify-between">
                                                    <h3 className="text-lg font-bold text-gray-800">
                                                        {p.title}
                                                    </h3>

                                                </div>

                                                <p className="text-gray-500 text-sm">
                                                    {p.category} - {p.brand}
                                                </p>

                                                <div className="flex justify-between items-end mt-4">
                                                    {/* Quantity */}
                                                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                                                       
                                                    </div>

                                                    <span className="text-xl font-bold text-gray-900">
                                                        ${p.price}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })
                            }
                            <button
                                onClick={clearCart}
                                className="w-full mt-4 bg-red-300 text-black py-3 rounded-xl font-semibold hover:bg-red-600 transition-all"
                            >
                                Clear Cart
                            </button>
                        </div>

                        {/* RIGHT COLUMN */}
                        <div className="lg:w-1/3">
                            <div className="bg-white rounded-2xl border border-gray-200 shadow-lg sticky top-24">

                                <div className="bg-emerald-50 p-4 border-b border-emerald-100 text-center">
                                    <h3 className="text-lg font-bold text-emerald-800">
                                        Cart Summary
                                    </h3>
                                </div>

                                <div className="p-6 space-y-4">
                                    <div className="flex justify-between text-gray-600">
                                        <span>Sub Total:</span>
                                        <span className="font-semibold text-gray-900">
                                            ${subtotal.toFixed(2)}
                                        </span>
                                    </div>

                                    <div className="space-y-2 py-4 border-y border-gray-100">
                                        <div className="flex justify-between text-sm text-gray-500">
                                            <span>GST:</span>
                                            <span>${gst.toFixed(2)}</span>
                                        </div>

                                        <div className="flex justify-between text-sm text-gray-500">
                                            <span>Delivery Charge:</span>
                                            <span>${delivery}</span>
                                        </div>
                                    </div>

                                    <div className="flex justify-between items-center pt-2">
                                        <span className="text-xl font-bold text-gray-900">
                                            Total
                                        </span>
                                        <span className="text-2xl font-black text-indigo-600">
                                            ${total.toFixed(2)}
                                        </span>
                                    </div>

                                    <button className="w-full mt-6 bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all">
                                        Proceed to Checkout
                                    </button>
                                </div>

                            </div>

                        </div>

                    </div>
                </main>
                <Footer />
            </div>
        </>
    )
}

export default Cart
