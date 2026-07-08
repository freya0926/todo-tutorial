import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

// jsdom은 matchMedia를 구현하지 않는다. next-themes 등이 시스템 테마 감지를 위해
// 사용하므로 항상 "매치되지 않음"을 반환하는 최소 구현을 제공한다.
if (!window.matchMedia) {
  window.matchMedia = (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }) as unknown as MediaQueryList;
}

// 각 테스트가 끝나면 렌더링된 DOM을 정리한다.
afterEach(() => {
  cleanup();
});
