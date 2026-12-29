"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { HOME_FAQ_DATA } from "@/lib/home-faq";

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="bg-white py-16 px-6">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center p-2 bg-blue-50 rounded-full mb-4">
                        <HelpCircle className="w-6 h-6 text-brand-navy" />
                    </div>
                    <h2 className="text-3xl font-serif font-bold text-gray-900 mb-3">
                        자주 묻는 질문 (FAQ)
                    </h2>
                    <p className="text-gray-500">
                        성명학 및 서비스 이용과 관련하여 가장 많이 궁금해하시는 내용입니다.
                    </p>
                </div>

                <div className="space-y-4">
                    {HOME_FAQ_DATA.map((item, index) => (
                        <div
                            key={index}
                            className={`border border-gray-200 rounded-xl overflow-hidden transition-all duration-300 ${openIndex === index ? 'shadow-md border-brand-gold/50 bg-blue-50/30' : 'hover:border-gray-300'}`}
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full flex items-center justify-between p-5 text-left bg-white focus:outline-none"
                            >
                                <span className={`font-bold text-lg ${openIndex === index ? 'text-brand-navy' : 'text-gray-700'}`}>
                                    Q. {item.question}
                                </span>
                                {openIndex === index ? (
                                    <ChevronUp className="w-5 h-5 text-gray-400" />
                                ) : (
                                    <ChevronDown className="w-5 h-5 text-gray-400" />
                                )}
                            </button>

                            <div
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}
                            >
                                <div className="p-5 pt-0 text-gray-600 leading-relaxed border-t border-dashed border-gray-100">
                                    {item.answer}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
