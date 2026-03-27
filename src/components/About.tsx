import React from 'react';

const About: React.FC = () => {
    return (
        <section id="about" className="section bg-white">
            <div className="container">
                <h2 className="section-title">少年団について</h2>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h3 className="text-2xl font-bold mb-4 text-blue-900">
                            「正しく、強く、美しく」
                        </h3>
                        <p className="mb-4 text-gray-600 leading-relaxed">
                            当少年団は、剣道を通じて青少年の健全な育成を目指しています。
                            単に試合に勝つことだけでなく、礼儀作法や相手を思いやる心を育むことを大切にしています。
                        </p>
                        <p className="mb-4 text-gray-600 leading-relaxed">
                            初心者から経験者まで、それぞれのレベルに合わせて丁寧に指導いたします。
                            仲間と共に汗を流し、心身ともに成長できる場所です。
                        </p>
                        <ul className="list-disc list-inside text-gray-600 mt-4 space-y-2">
                            <li>礼節を重んじる指導</li>
                            <li>基本に忠実な剣道</li>
                            <li>仲間との絆づくり</li>
                        </ul>
                    </div>
                    <div className="rounded-lg overflow-hidden shadow-lg h-64 bg-gray-200 flex items-center justify-center">
                        {/* Placeholder for image */}
                        <span className="text-gray-400">稽古風景の画像</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
