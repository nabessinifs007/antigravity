import React from 'react';
import { MapPin, Clock } from 'lucide-react';

const Schedule: React.FC = () => {
    return (
        <section id="schedule" className="section bg-gray-50">
            <div className="container">
                <h2 className="section-title">稽古スケジュール</h2>

                <div className="bg-white rounded-lg shadow-md p-6 md:p-8 max-w-4xl mx-auto">
                    <div className="grid gap-6 md:grid-cols-2">
                        <div>
                            <h3 className="text-xl font-bold mb-4 flex items-center text-blue-900">
                                <Clock className="mr-2" size={24} />
                                稽古時間
                            </h3>
                            <ul className="space-y-4">
                                <li className="flex justify-between border-b pb-2">
                                    <span className="font-semibold">火曜日</span>
                                    <span>18:00 - 20:00</span>
                                </li>
                                <li className="flex justify-between border-b pb-2">
                                    <span className="font-semibold">木曜日</span>
                                    <span>18:00 - 20:00</span>
                                </li>
                                <li className="flex justify-between border-b pb-2">
                                    <span className="font-semibold">土曜日</span>
                                    <span>09:00 - 12:00</span>
                                </li>
                            </ul>
                            <p className="mt-4 text-sm text-gray-500">
                                ※祝日はお休みの場合があります。見学ご希望の方は事前にお問い合わせください。
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold mb-4 flex items-center text-blue-900">
                                <MapPin className="mr-2" size={24} />
                                稽古場所
                            </h3>
                            <p className="mb-2 font-semibold">市民体育館 武道場</p>
                            <p className="mb-4 text-gray-600">〒000-0000 〇〇県〇〇市〇〇町1-1</p>
                            <div className="bg-gray-200 h-48 rounded flex items-center justify-center">
                                <span className="text-gray-500">Google Maps Placeholder</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Schedule;
