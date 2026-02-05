'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

export default function Home() {
  const [isVisible, setIsVisible] = useState<{ [key: string]: boolean }>({});
  const observerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({
              ...prev,
              [entry.target.id]: true,
            }));
          }
        });
      },
      { threshold: 0.1 }
    );

    observerRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      {/* Section 1: The Intro */}
      <section
        id="intro"
        ref={(el) => { observerRefs.current[0] = el; }}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1498654896293-37aacf113fd9?q=80&w=2070&auto=format&fit=crop"
            alt="Premium grilled mackerel"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/40 via-transparent to-[#0A0A0A]/40" />
        </div>

        {/* Content */}
        <div
          className={`relative z-10 text-center px-6 transform transition-all duration-1500 ${
            isVisible['intro'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <p className="text-[#C9A962] text-sm md:text-base tracking-[0.3em] mb-6 font-light uppercase">
            Premium Selection
          </p>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-gold-gradient leading-tight mb-8">
            바다의 스테이크,
            <br />
            <span className="text-white">제주의 붉은 보석.</span>
          </h1>
          <div className="section-divider mx-auto mb-8" />
          <p className="font-elegant text-white/60 text-lg md:text-xl max-w-xl mx-auto">
            1%의 프리미엄, 자연이 선물한 완벽한 맛
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-[#C9A962]/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-[#C9A962] rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Section 2: The Logic */}
      <section
        id="logic"
        ref={(el) => { observerRefs.current[1] = el; }}
        className="py-24 md:py-32 px-6 bg-[#0A0A0A]"
      >
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div
            className={`text-center mb-20 transform transition-all duration-1000 ${
              isVisible['logic'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="text-[#C9A962] text-sm tracking-[0.3em] mb-4">THE PHILOSOPHY</p>
            <h2 className="font-display text-3xl md:text-5xl text-white mb-6">
              왜 <span className="text-gold-gradient">1%</span>의 고등어인가?
            </h2>
            <div className="section-divider mx-auto" />
          </div>

          {/* Zigzag Layout */}
          <div className="space-y-24">
            {/* Row 1 */}
            <div
              className={`flex flex-col md:flex-row items-center gap-12 transform transition-all duration-1000 delay-200 ${
                isVisible['logic'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex-1 order-2 md:order-1">
                <p className="text-[#C9A962] text-sm tracking-widest mb-4">OMEGA-3 RICHNESS</p>
                <h3 className="font-display text-2xl md:text-3xl text-white mb-6">
                  지방층의 예술,
                  <br />
                  <span className="text-gold-gradient">오메가-3</span>의 마블링
                </h3>
                <p className="font-elegant text-white/70 leading-relaxed text-lg">
                  최고급 한우의 마블링처럼, 고등어에도 지방의 황금비율이 있습니다.
                  겨울철 제주 근해에서 가장 차가운 물에서 자란 대고등어만이 가질 수 있는
                  두꺼운 오메가-3 지방층. 이 순간만을 위해 1년을 기다립니다.
                </p>
              </div>
              <div className="flex-1 order-1 md:order-2">
                <div className="relative aspect-square overflow-hidden rounded-sm">
                  <Image
                    src="https://images.unsplash.com/photo-1510130387422-82bed34b37e9?q=80&w=2070&auto=format&fit=crop"
                    alt="Mackerel fat layer cross-section"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 border border-[#C9A962]/20" />
                </div>
              </div>
            </div>

            {/* Row 2 */}
            <div
              className={`flex flex-col md:flex-row items-center gap-12 transform transition-all duration-1000 delay-400 ${
                isVisible['logic'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex-1">
                <div className="relative aspect-square overflow-hidden rounded-sm">
                  <Image
                    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop"
                    alt="Sizzling mackerel"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 border border-[#C9A962]/20" />
                </div>
              </div>
              <div className="flex-1">
                <p className="text-[#C9A962] text-sm tracking-widest mb-4">SELECTIVE CURATION</p>
                <h3 className="font-display text-2xl md:text-3xl text-white mb-6">
                  100마리 중
                  <br />
                  <span className="text-gold-gradient">단 1마리</span>
                </h3>
                <p className="font-elegant text-white/70 leading-relaxed text-lg">
                  무게 600g 이상, 지방 함량 15% 이상, 선도 A+ 등급.
                  까다로운 8단계 선별 과정을 통과한 극소수의 고등어만이
                  프리미엄 컬렉션의 이름을 달 수 있습니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: The Sizzle */}
      <section
        id="sizzle"
        ref={(el) => { observerRefs.current[2] = el; }}
        className="relative py-32 md:py-48 overflow-hidden"
      >
        {/* Full-width Background */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=2070&auto=format&fit=crop"
            alt="Sizzling mackerel"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#0A0A0A]/70 backdrop-blur-sm" />
        </div>

        {/* Content */}
        <div
          className={`relative z-10 text-center px-6 transform transition-all duration-1000 ${
            isVisible['sizzle'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-[#C9A962] text-sm tracking-[0.3em] mb-6">THE SIZZLE</p>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl text-white max-w-4xl mx-auto leading-tight mb-8">
            입안 가득 터지는
            <br />
            <span className="text-gold-gradient">고소한 풍미</span>,
            <br />
            육즙을 가두다.
          </h2>
          <div className="section-divider mx-auto mb-8" />
          <p className="font-elegant text-white/60 text-lg md:text-xl max-w-2xl mx-auto">
            자글자글 끓어오르는 기름의 교향곡,
            <br className="hidden md:block" />
            한 입 베어 물면 퍼지는 바다의 선물
          </p>

          {/* Video Placeholder */}
          <div className="mt-16 max-w-4xl mx-auto">
            <div className="relative aspect-video bg-[#1A1A1A] rounded-sm overflow-hidden border border-[#C9A962]/20">
              <Image
                src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?q=80&w=2070&auto=format&fit=crop"
                alt="Cooking video placeholder"
                fill
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 rounded-full bg-[#C9A962]/20 border-2 border-[#C9A962] flex items-center justify-center hover:bg-[#C9A962]/40 transition-colors">
                  <div className="w-0 h-0 border-l-[20px] border-l-[#C9A962] border-y-[12px] border-y-transparent ml-2" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: The Convenience */}
      <section
        id="convenience"
        ref={(el) => { observerRefs.current[3] = el; }}
        className="py-24 md:py-32 px-6 bg-gradient-to-b from-[#0A0A0A] to-[#0D0D0D]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-16">
            {/* Image */}
            <div
              className={`flex-1 transform transition-all duration-1000 ${
                isVisible['convenience'] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
              }`}
            >
              <div className="relative aspect-square overflow-hidden rounded-sm">
                <Image
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=2070&auto=format&fit=crop"
                  alt="Master craftsman removing bones"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 border border-[#C9A962]/20" />
              </div>
            </div>

            {/* Content */}
            <div
              className={`flex-1 transform transition-all duration-1000 delay-200 ${
                isVisible['convenience'] ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
              }`}
            >
              <p className="text-[#C9A962] text-sm tracking-[0.3em] mb-4">THE ARTISAN</p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white mb-8">
                가시 없는
                <br />
                <span className="text-gold-gradient">100% 순살</span>,
                <br />
                굽기만 하세요.
              </h2>
              <div className="section-divider mb-8" />
              <p className="font-elegant text-white/70 leading-relaxed text-lg mb-8">
                30년 경력 장인의 손끝에서 완성되는 99.9% 가시 제거.
                뼈를 발라내는 것이 아닌, 살을 살리는 기술.
                당신은 오직, <span className="text-[#C9A962]">맛에만 집중</span>하면 됩니다.
              </p>

              {/* Features */}
              <div className="space-y-4">
                {[
                  { label: '가시 제거율', value: '99.9%' },
                  { label: '손질 소요 시간', value: '23분 / 1마리' },
                  { label: '장인 경력', value: '30년+' },
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center border-b border-[#C9A962]/10 pb-3">
                    <span className="text-white/50 text-sm">{item.label}</span>
                    <span className="text-[#C9A962] font-display text-lg">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: The Offer */}
      <section
        id="offer"
        ref={(el) => { observerRefs.current[4] = el; }}
        className="py-24 md:py-32 px-6 bg-[#0A0A0A]"
      >
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div
            className={`text-center mb-16 transform transition-all duration-1000 ${
              isVisible['offer'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="text-[#C9A962] text-sm tracking-[0.3em] mb-4">THE COLLECTION</p>
            <h2 className="font-display text-3xl md:text-5xl text-white mb-6">
              프리미엄 <span className="text-gold-gradient">컬렉션</span>
            </h2>
            <div className="section-divider mx-auto mb-6" />
            <p className="font-elegant text-white/60 text-lg max-w-xl mx-auto">
              특별한 순간을 위한, 특별한 선택
            </p>
          </div>

          {/* Package Image */}
          <div
            className={`max-w-3xl mx-auto mb-16 transform transition-all duration-1000 delay-200 ${
              isVisible['offer'] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <div className="relative aspect-video overflow-hidden rounded-sm">
              <Image
                src="https://images.unsplash.com/photo-1577003811926-53b288a6e5d0?q=80&w=2070&auto=format&fit=crop"
                alt="Premium gift box packaging"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 border border-[#C9A962]/20" />
            </div>
          </div>

          {/* Product Cards */}
          <div
            className={`grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16 transform transition-all duration-1000 delay-400 ${
              isVisible['offer'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Signature 10 Pack */}
            <div className="product-card p-8 text-center">
              <p className="text-[#C9A962] text-xs tracking-widest mb-2">SIGNATURE</p>
              <h3 className="font-display text-2xl text-white mb-4">시그니처 10팩</h3>
              <p className="font-elegant text-white/50 text-sm mb-6">
                가족 모임, 특별한 손님 접대를 위한
                <br />
                넉넉한 프리미엄 세트
              </p>
              <div className="text-[#C9A962] text-3xl font-display mb-2">
                ₩189,000
              </div>
              <p className="text-white/30 text-sm line-through mb-6">₩230,000</p>
              <button className="btn-gold w-full">
                장바구니 담기
              </button>
            </div>

            {/* Tasting 5 Pack */}
            <div className="product-card p-8 text-center">
              <p className="text-[#C9A962] text-xs tracking-widest mb-2">TASTING</p>
              <h3 className="font-display text-2xl text-white mb-4">테이스팅 5팩</h3>
              <p className="font-elegant text-white/50 text-sm mb-6">
                처음 경험하는 분들을 위한
                <br />
                프리미엄 입문 세트
              </p>
              <div className="text-[#C9A962] text-3xl font-display mb-2">
                ₩99,000
              </div>
              <p className="text-white/30 text-sm line-through mb-6">₩120,000</p>
              <button className="btn-gold w-full">
                장바구니 담기
              </button>
            </div>
          </div>

          {/* CTA Button */}
          <div
            className={`text-center transform transition-all duration-1000 delay-600 ${
              isVisible['offer'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <button className="btn-gold text-lg px-12 py-5 gold-shimmer">
              프리미엄 미식 경험하기
            </button>
            <p className="text-white/30 text-sm mt-6">
              무료 배송 · 신선 보장 · 100% 만족 보증
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-[#C9A962]/10 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[#C9A962] font-display text-2xl mb-4">제주 프리미엄 고등어</p>
          <p className="text-white/30 text-sm mb-8">
            바다의 스테이크, 제주의 붉은 보석
          </p>
          <div className="flex justify-center gap-8 text-white/40 text-sm">
            <a href="#" className="hover:text-[#C9A962] transition-colors">브랜드 스토리</a>
            <a href="#" className="hover:text-[#C9A962] transition-colors">상품 안내</a>
            <a href="#" className="hover:text-[#C9A962] transition-colors">고객 지원</a>
            <a href="#" className="hover:text-[#C9A962] transition-colors">FAQ</a>
          </div>
          <div className="mt-8 pt-8 border-t border-[#C9A962]/10">
            <p className="text-white/20 text-xs">
              © 2026 Premium Jeju Mackerel. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
