// Runs in <head> before the page paints, so a saved dark theme never flashes light.
// Uses the same "theme" localStorage key that AnimatedThemeToggler writes to;
// without a saved choice it follows the system setting.
export const themeScript = `(() => {
	try {
		const saved = localStorage.getItem("theme");
		const dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
		document.documentElement.classList.toggle("dark", dark);
	} catch {}
})();`;
