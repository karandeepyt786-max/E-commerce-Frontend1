import React, { useState } from 'react'

const Main8 = () => {
    const [email, setEmail] = useState("")
    const [isSubscribed, setIsSubscribed] = useState(false)

    const handleSubscribe = (e) => {
        e.preventDefault()
        if (!email || !email.includes("@")) {
            alert("Please enter a valid email address.")
            return
        }

        setIsSubscribed(true)
        setEmail("")
        setTimeout(() => {
            setIsSubscribed(false)
        }, 5000)
    }

    return (
        <div className='w-[95%] lg:w-[80%] mx-auto min-h-[400px] flex items-center justify-between py-20 bg-white rounded-3xl my-10 overflow-hidden shadow-sm border border-gray-100/60'>
            <div className="hidden lg:block w-[20%]">
                <img src="/Main8/image1.png" className='w-full h-auto object-contain' alt="Newsletter Left" />
            </div>

            <div className="w-full lg:w-[60%] flex flex-col items-center gap-6 px-6 text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl text-[#484848] font-bold volkhov text-center leading-tight">
                    Subscribe To Our Newsletter
                </div>
                <p className="text-[#8A8A8A] text-center text-sm max-w-[500px]">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis ultrices sollicitudin aliquam sem.
                </p>

                <form 
                    onSubmit={handleSubscribe} 
                    className="w-full max-w-[500px] flex flex-col sm:flex-row gap-3 shadow-lg p-2 rounded-xl bg-white mt-4 border border-gray-100"
                >
                    <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="FascoInfo@gmail.com" 
                        className="flex-grow px-4 py-3 outline-none text-[#484848] placeholder:text-[#8A8A8A] text-sm bg-transparent"
                    />
                    <button 
                        type="submit" 
                        className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium whitespace-nowrap cursor-pointer active:scale-95"
                    >
                        Subscribe Now
                    </button>
                </form>

                {isSubscribed && (
                    <div className="text-xs font-semibold text-green-600 bg-green-50 border border-green-200 px-4 py-2 rounded-xl transition-all">
                        ✓ Thank you for subscribing to FASCO! Check your inbox for updates.
                    </div>
                )}
            </div>

            <div className="hidden lg:block w-[20%]">
                <img src="/Main8/image2.png" className='w-full h-auto object-contain' alt="Newsletter Right" />
            </div>
        </div>
    )
}

export default Main8
