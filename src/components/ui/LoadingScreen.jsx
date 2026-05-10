import { useEffect } from "react";

// Loading screen bypassed — calls onComplete immediately so the site loads
// without any intro sequence blocking the user.
export default function LoadingScreen({ onComplete }) {
  useEffect(() => {
    onComplete();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}
