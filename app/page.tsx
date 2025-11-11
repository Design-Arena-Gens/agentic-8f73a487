"use client";

import ThreePromo from "../components/ThreePromo";

export default function Page() {
  return (
    <main>
      <ThreePromo />
      <style jsx>{`
        main {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, rgba(10, 16, 28, 0.9), rgba(3, 9, 18, 1));
          padding: 3vh 1.5vw;
        }
      `}</style>
    </main>
  );
}
