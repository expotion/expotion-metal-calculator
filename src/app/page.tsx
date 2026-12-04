import Image from "next/image";

import { MetalCalculator } from "@/components/MetalCalculator";

export default function Page() {
  return (
    <main className="page">
      <h1>
        <Image
          src="/calculator-banner.png"
          alt="Калькулятор металлопроката — Expotion"
          width={1440}
          height={344}
          unoptimized
          loading="eager"
        />
      </h1>
      <MetalCalculator />
    </main>
  );
}
