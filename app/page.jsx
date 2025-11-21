"use client";

export default function Page() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full backdrop-blur-lg z-50 border-b"
           style={{borderColor: '#334155', background: '#0f172add'}} >
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">
            Open screener
          </h1>
          <button className="rounded-xl px-6 py-2 font-semibold shadow-md hover:opacity-90 transition"
                  style={{background: 'Light blue and white'}} >
            Get Started
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-20">
        
      <section className="relative text-center py-20 min-h-screen flex items-center justify-center"
               style={{backgroundImage: "none", backgroundSize: 'cover', backgroundPosition: 'center'}}>
        
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Revolutionize Your Open Screen Experience
          </h1>
          <p className="text-xl md:text-2xl opacity-90 mb-8 max-w-3xl mx-auto">
            Seamless ticket booking and unlimited food & beverage ordering at your fingertips.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="rounded-xl px-8 py-4 text-lg font-bold shadow-md hover:opacity-90 transition"
                    style={{background: 'Light blue and white'}}>
              Get Started
            </button>
            <button className="rounded-xl border-2 px-8 py-4 text-lg font-semibold hover:opacity-80 transition"
                    style={{borderColor: '#334155'}}>
              Learn More
            </button>
          </div>
        </div>
      </section>
        
      <section className="py-20 max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div key=0 className="rounded-xl p-8 shadow-lg transition hover:scale-105"
               style={{background: '#1e293b'}} >
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-bold mb-3">Mobile Ticket and Food Ordering</h3>
            <p className="opacity-70">Simplify bookings and food orders in one platform with our mobile-first design.</p>
          </div>
          <div key=1 className="rounded-xl p-8 shadow-lg transition hover:scale-105"
               style={{background: '#1e293b'}} >
            <div className="text-4xl mb-4">⏱️</div>
            <h3 className="text-xl font-bold mb-3">Pre-Ordering & Pickup</h3>
            <p className="opacity-70">Minimize wait times with pre-order options for food and beverages, ready for pickup upon arrival.</p>
          </div>
          <div key=2 className="rounded-xl p-8 shadow-lg transition hover:scale-105"
               style={{background: '#1e293b'}} >
            <div className="text-4xl mb-4">💳</div>
            <h3 className="text-xl font-bold mb-3">Integrated Payment System</h3>
            <p className="opacity-70">Enjoy seamless transactions with our integrated mPOS system supporting various payment options.</p>
          </div>
        </div>
      </section>
      </main>

      
      <footer className="border-t py-12" style={{borderColor: '#334155'}} >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-xl mb-4">Varsith pvtltd</h3>
              <p className="opacity-70">Feel the warmth with loved ones</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="opacity-70 mb-2">📧 varshith@gmailcom</p>
              <p className="opacity-70 mb-2">📞 9999999</p>
              <p className="opacity-70">📍 Hyderabad, India</p>
            </div>
            
          </div>
          <div className="text-center opacity-60 pt-8 border-t" style={{borderColor: '#334155'}} >
            <p>© 2024 Varsith pvtltd • Built with AI</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
