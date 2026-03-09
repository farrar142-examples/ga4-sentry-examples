import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section */}
      <header className="container mx-auto px-6 py-16">
        <nav className="flex justify-between items-center mb-16">
          <h1 className="text-2xl font-bold text-white">🚀 FullStack Sentry</h1>
          <div className="flex gap-4">
            <Link
              href="/sentry-example-page"
              className="text-purple-300 hover:text-white transition"
            >
              Sentry 테스트
            </Link>
          </div>
        </nav>

        <div className="text-center py-20">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Next.js + Kotlin
            <span className="block text-purple-400">Sentry 통합 예제</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
            개발 환경에서는 Sentry 비활성화, 프로덕션에서는 활성화되는
            풀스택 모니터링 예제 프로젝트입니다.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/sentry-example-page"
              className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition"
            >
              에러 테스트하기
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              className="px-8 py-4 border border-purple-400 text-purple-300 hover:bg-purple-900/50 font-semibold rounded-lg transition"
            >
              GitHub
            </a>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white/5 backdrop-blur rounded-xl p-8 border border-white/10">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold text-white mb-2">Next.js 16</h3>
            <p className="text-gray-400">
              최신 App Router와 Server Components로 빠른 프론트엔드
            </p>
          </div>
          <div className="bg-white/5 backdrop-blur rounded-xl p-8 border border-white/10">
            <div className="text-4xl mb-4">🔥</div>
            <h3 className="text-xl font-semibold text-white mb-2">Kotlin Spring Boot</h3>
            <p className="text-gray-400">
              타입 안전한 백엔드 API 서버
            </p>
          </div>
          <div className="bg-white/5 backdrop-blur rounded-xl p-8 border border-white/10">
            <div className="text-4xl mb-4">🛡️</div>
            <h3 className="text-xl font-semibold text-white mb-2">Sentry 통합</h3>
            <p className="text-gray-400">
              환경별 에러 모니터링 자동 설정
            </p>
          </div>
        </div>
      </section>

      {/* Environment Info */}
      <section className="container mx-auto px-6 py-16">
        <div className="bg-white/5 backdrop-blur rounded-xl p-8 border border-white/10">
          <h3 className="text-2xl font-semibold text-white mb-6">환경별 설정</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-green-900/30 rounded-lg border border-green-500/30">
              <h4 className="font-semibold text-green-400 mb-2">🔧 개발 환경</h4>
              <code className="text-sm text-gray-300">npm run dev</code>
              <p className="text-gray-400 mt-2 text-sm">Sentry 비활성화 → 콘솔에만 로그</p>
            </div>
            <div className="p-4 bg-blue-900/30 rounded-lg border border-blue-500/30">
              <h4 className="font-semibold text-blue-400 mb-2">🚀 프로덕션</h4>
              <code className="text-sm text-gray-300">docker-compose up</code>
              <p className="text-gray-400 mt-2 text-sm">Sentry 활성화 → 대시보드로 전송</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-8 text-center text-gray-500">
        <p>Built with Next.js, Kotlin, Sentry & GA4</p>
      </footer>
    </div>
  );
}
