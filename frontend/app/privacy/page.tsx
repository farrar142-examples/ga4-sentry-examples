import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-6 py-16">
        <nav className="mb-12">
          <Link
            href="/"
            className="text-purple-400 hover:text-white transition"
          >
            ← 홈으로
          </Link>
        </nav>

        <article className="prose prose-invert max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-8">
            개인정보 처리방침
          </h1>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-white mb-4">
              1. 수집하는 정보
            </h2>
            <p className="text-gray-300">
              본 웹사이트는 Google Analytics 4를 사용하여 다음과 같은 익명화된
              정보를 수집합니다:
            </p>
            <ul className="list-disc list-inside text-gray-300 mt-2 space-y-1">
              <li>방문한 페이지 및 체류 시간</li>
              <li>브라우저 유형 및 기기 정보</li>
              <li>대략적인 위치 (국가/도시 수준)</li>
              <li>유입 경로 (검색, 직접 방문 등)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-white mb-4">
              2. 쿠키 사용
            </h2>
            <p className="text-gray-300">
              본 웹사이트는 분석 목적의 쿠키를 사용합니다. 사용자는 쿠키 동의
              배너를 통해 쿠키 사용에 동의하거나 거부할 수 있습니다.
            </p>
            <p className="text-gray-300 mt-2">
              쿠키 동의를 거부하더라도 웹사이트의 기본 기능은 정상적으로
              이용할 수 있습니다.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-white mb-4">
              3. 정보의 사용
            </h2>
            <p className="text-gray-300">수집된 정보는 다음 목적으로 사용됩니다:</p>
            <ul className="list-disc list-inside text-gray-300 mt-2 space-y-1">
              <li>웹사이트 이용 현황 분석</li>
              <li>서비스 개선</li>
              <li>기술적 문제 해결</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-white mb-4">
              4. 동의 철회
            </h2>
            <p className="text-gray-300">
              브라우저의 쿠키를 삭제하면 동의 상태가 초기화되며, 다시 방문 시
              쿠키 동의 배너가 표시됩니다.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-white mb-4">
              5. 문의
            </h2>
            <p className="text-gray-300">
              개인정보 처리에 관한 문의사항이 있으시면 관리자에게 연락해 주세요.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
