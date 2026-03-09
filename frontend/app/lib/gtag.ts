import { sendGAEvent } from "@next/third-parties/google";

// Window 타입 확장 (gtag 함수만 추가)
declare global {
  interface Window {
    gtag: Gtag.Gtag;
  }
}

// GA4 ID
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

/**
 * 안전한 gtag 호출 (window.gtag가 있을 때만 실행)
 */
export const safeGtag: Gtag.Gtag = <Command extends keyof Gtag.GtagCommands>(
  command: Command,
  ...args: Gtag.GtagCommands[Command]
) => {
  if (typeof window !== "undefined" && window.gtag && typeof window.gtag === "function") {
    return window.gtag(command, ...args);
  }
  return;
};

// 페이지뷰 이벤트
export const pageview = (url: string) => {
  safeGtag("config", GA_ID, {
    page_path: url,
  });
};

// 커스텀 이벤트 전송 (@next/third-parties 사용)
interface GTagEvent {
  action: string;
  category?: string;
  label?: string;
  value?: number;
  [key: string]: string | number | undefined;
}

export const sendEvent = ({ action, ...rest }: GTagEvent) => {
  sendGAEvent("event", action, rest);
};

// 사용자 속성 설정
export const setUserProperty = (key: string, value: string) => {
  safeGtag("set", "user_properties", {
    [key]: value,
  });
};
