import React from 'react';

const Instructors: React.FC = () => {
    const instructors = [
        {
            name: "山田 太郎",
            rank: "教士七段",
            role: "団長",
            message: "基本を大切に、楽しく厳しく指導します。"
        },
        {
            name: "鈴木 一郎",
            rank: "錬士六段",
            role: "副団長",
            message: "剣道を通じて強い心を育てましょう。"
        },
        {
            name: "佐藤 花子",
            rank: "五段",
            role: "指導員",
            message: "初心者の方も安心して来てください。"
        }
    ];

    return (
        <section id="instructors" className="section bg-white">
            <div className="container">
                <h2 className="section-title">指導者紹介</h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {instructors.map((instructor, index) => (
                        <div key={index} className="bg-gray-50 rounded-lg p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                                <span className="text-gray-500">写真</span>
                            </div>
                            <h3 className="text-xl font-bold mb-1">{instructor.name}</h3>
                            <p className="text-blue-900 font-semibold mb-2">{instructor.rank}</p>
                            <p className="text-sm text-gray-500 mb-4">{instructor.role}</p>
                            <p className="text-gray-600 text-sm">
                                {instructor.message}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Instructors;
