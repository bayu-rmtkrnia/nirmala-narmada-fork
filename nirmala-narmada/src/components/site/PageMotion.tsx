import { ParallaxCards } from "./ParallaxCards";
import { RevealObserver } from "./RevealObserver";

// Entrance motion and floating cards. Rendered inside each page, not in the root layout: both
// write to the page's own elements, so they must start only after that page has hydrated.
export function PageMotion() {
  return (
    <>
      <RevealObserver />
      <ParallaxCards />
    </>
  );
}
