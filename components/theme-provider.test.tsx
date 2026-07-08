import { fireEvent, render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/components/theme-provider";

function isDark() {
  return document.documentElement.classList.contains("dark");
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.className = "";
});

describe("ThemeProvider - ThemeHotkey", () => {
  it("입력 요소에 포커스가 있을 때 'd'를 눌러도 테마가 바뀌지 않는다", () => {
    render(
      <ThemeProvider defaultTheme="light" enableSystem={false}>
        <input aria-label="검색" />
      </ThemeProvider>
    );
    expect(isDark()).toBe(false);

    fireEvent.keyDown(screen.getByLabelText("검색"), { key: "d" });

    expect(isDark()).toBe(false);
  });

  it("Ctrl+D 같은 모디파이어 조합은 테마를 토글하지 않는다", () => {
    render(
      <ThemeProvider defaultTheme="light" enableSystem={false}>
        <div>content</div>
      </ThemeProvider>
    );
    expect(isDark()).toBe(false);

    fireEvent.keyDown(document.body, { key: "d", ctrlKey: true });

    expect(isDark()).toBe(false);
  });

  it("일반 요소에 포커스가 있을 때 'd'를 누르면 dark ↔ light가 토글된다", () => {
    render(
      <ThemeProvider defaultTheme="light" enableSystem={false}>
        <div>content</div>
      </ThemeProvider>
    );
    expect(isDark()).toBe(false);

    fireEvent.keyDown(document.body, { key: "d" });
    expect(isDark()).toBe(true);

    fireEvent.keyDown(document.body, { key: "d" });
    expect(isDark()).toBe(false);
  });
});
