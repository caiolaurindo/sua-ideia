"use client";

import { GovBar } from "@uigovpe/components";

export default function BarraGoverno() {
  return (
    <GovBar
      showCookies={false}
      ui={{ container: { className: "barra-governo" } }}
    />
  );
}
