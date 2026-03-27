import React from 'react';
import { Trophy, Medal } from 'lucide-react';

const Achievements: React.FC = () => {
    const achievements = [
        {
            year: "2024年",
            tournament: "第XX回 市民剣道大会",
            result: "小学生団体の部 優勝",
            icon: <Trophy className="text-yellow-500" size={24} />
        },
        {
            year: "2024年",
            tournament: "県下少年剣道大会",
            result: "中学生個人の部 準優勝",
            icon: <Medal className="text-gray-400" size={24} />
        },
        {
            year: "2023年",
            tournament: "秋季地区大会",
            result: "小学生高学年の部 3位",
            icon: <Medal className="text-orange-700" size={24} />
        }
    ];

    return (
        <section id="achievements" className="section bg-gray-50">
            <div className="container">
                <h2 className="section-title">戦績</h2>

                <div className="max-w-3xl mx-auto">
                    <div className="bg-white rounded-lg shadow-md overflow-hidden">
                        {achievements.map((item, index) => (
                            <div key={index} className={`p-6 flex items-center ${index !== achievements.length - 1 ? 'border-b' : ''}`}>
                                <div className="mr-6 bg-gray-100 p-3 rounded-full">
                                    {item.icon}
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">{item.year}</p>
                                    <h3 className="text-lg font-bold mb-1">{item.tournament}</h3>
                                    <p className="text-blue-900 font-semibold">{item.result}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-8">
                        <p className="text-gray-600">
                            日々の稽古の成果を発揮し、多くの大会で入賞しています。<br />
                            勝敗だけでなく、試合を通じて学ぶことを大切にしています。
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Achievements;
