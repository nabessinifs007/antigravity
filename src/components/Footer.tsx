import React from 'react';
import { Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="container">
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'var(--font-serif)' }}>剣道少年団</h3>
                        <p className="text-gray-400">
                            心技体を磨き、礼節を学ぶ。<br />
                            見学・体験は随時受け付けています。
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4 text-lg">お問い合わせ</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li className="flex items-center">
                                <Phone size={18} className="mr-2" />
                                090-0000-0000 (代表: 山田)
                            </li>
                            <li className="flex items-center">
                                <Mail size={18} className="mr-2" />
                                info@example.com
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4 text-lg">リンク</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">入団案内</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">保護者の声</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">プライバシーポリシー</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Kendo Dojo. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
