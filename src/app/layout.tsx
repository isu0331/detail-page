import type { Metadata } from 'next';
import { Noto_Serif_KR, Noto_Sans_KR } from 'next/font/google';
import './globals.css';

const notoSerifKR = Noto_Serif_KR({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-display',
});

const notoSansKR = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-elegant',
});

export const metadata: Metadata = {
  title: '제주 프리미엄 고등어 | 바다의 스테이크',
  description: '1%의 프리미엄, 자연이 선물한 완벽한 맛. 제주 근해에서 엄선한 최고급 고등어.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${notoSerifKR.variable} ${notoSansKR.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
