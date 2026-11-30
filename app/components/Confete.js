"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// react-confetti é puramente decorativo e só roda no navegador:
// carregamos em um chunk separado, fora do bundle inicial.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  useEffect(() => {
    if (terminou) return;
    function atualizar() {
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    }
    atualizar();
    window.addEventListener("resize", atualizar, { passive: true });
    return () => window.removeEventListener("resize", atualizar);
  }, [terminou]);

  if (!tamanho || terminou) return null;

  return (
    <Confetti
      width={tamanho.width}
      height={tamanho.height}
      numberOfPieces={400}
      recycle={false}
      onConfettiComplete={() => setTerminou(true)}
      style={{ pointerEvents: "none" }}
    />
  );
}
