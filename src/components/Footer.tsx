import Link from "next/link";

export default function Footer() {
    return (
        <footer className="w-full bg-white py-6 border-t border-gray-100 mt-auto">
            <div className="max-w-screen-lg mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                <div className="mb-4 md:mb-0 text-center md:text-left">
                    <p className="font-semibold mb-1">이룸랩 (Irum Lab) · AI 작명소</p>
                    <p className="text-gray-400">사주명리학 기반 작명과 AI 네이밍 도구를 만듭니다.</p>
                    <p className="mt-1">Copyright © 2026. All rights reserved.</p>
                </div>
                <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2">
                    <Link href="/about" className="hover:text-gray-800 transition-colors">
                        소개
                    </Link>
                    <Link href="/contact" className="hover:text-gray-800 transition-colors">
                        문의하기
                    </Link>
                    <Link href="/terms" className="hover:text-gray-800 transition-colors">
                        이용약관
                    </Link>
                    <Link href="/privacy" className="hover:text-gray-800 transition-colors">
                        개인정보처리방침
                    </Link>
                </nav>
            </div>
        </footer>
    );
}
