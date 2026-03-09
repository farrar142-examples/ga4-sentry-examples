"use client";

import { useState, useEffect } from "react";

const CONSENT_KEY = "cookie_consent";

// window.gtag 직접 호출 (인라인 스크립트로 정의된 함수 사용)
const updateGtagConsent = (granted: boolean) => {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    const status = granted ? "granted" : "denied";
    window.gtag("consent", "update", {
      analytics_storage: status,
      ad_storage: status,
      ad_user_data: status,
      ad_personalization: status,
    });
  }
};

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY);
    if (!consent) {
      setVisible(true);
    }
    // 저장된 동의 상태는 GoogleAnalyticsProvider에서 복원함
  }, []);

  const handleAccept = () => {
    localStorage.setItem(CONSENT_KEY, "granted");
    updateGtagConsent(true);
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem(CONSENT_KEY, "denied");
    updateGtagConsent(false);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-slate-900/95 backdrop-blur border-t border-white/10">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-sm text-gray-300">
          <p>
            이 웹사이트는 사용자 경험 개선을 위해 쿠키를 사용합니다.{" "}
            <a href="/privacy" className="text-purple-400 hover:underline">
              개인정보 처리방침
            </a>
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleDecline}
            className="px-4 py-2 text-sm text-gray-400 hover:text-white border border-gray-600 hover:border-gray-400 rounded-lg transition"
          >
            거부
          </button>
          <button
            onClick={handleAccept}
            className="px-4 py-2 text-sm bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition"
          >
            동의
          </button>
        </div>
      </div>
    </div>
  );
}
