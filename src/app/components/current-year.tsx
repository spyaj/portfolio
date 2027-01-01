"use client";

import { useEffect, useRef } from "react";

type CurrentYearProps = {
  prefix?: string;
  suffix?: string;
};

export default function CurrentYear({ prefix = "", suffix = "" }: CurrentYearProps) {
  const yearRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (yearRef.current) {
      yearRef.current.textContent = String(new Date().getFullYear());
    }
  }, []);

  return <>{prefix}<span ref={yearRef} suppressHydrationWarning />{suffix}</>;
}
