import React from 'react';

const Hero: React.FC = () => {
    return (
        <section className="relative h-[80vh] flex items-center justify-center bg-gray-900 text-white overflow-hidden">
            <div className="absolute inset-0 z-0">
                {/* Placeholder for hero image */}
                <div className="w-full h-full bg-gradient-to-r from-blue-900 to-gray-900 opacity-90"></div>
                {/* Pattern overlay could go here */}
            </div>

            <div className="container relative z-10 text-center px-4">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-wider" style={{ fontFamily: 'var(--font-serif)' }}>
                    剣道少年団
                </h1>
                <p className="text-xl md:text-2xl mb-10 tracking-widest text-gray-300">
                    心技体を磨き、礼節を学ぶ
                </p>
                <a href="#about" className="btn btn-primary text-lg px-8 py-3">
                    少年団について
                </a>
            </div>
        </section>
    );
};

export default Hero;
