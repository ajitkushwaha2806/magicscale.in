"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { trackMetaEvent } from "@/lib/meta-pixel";

export default function MetaPixel({ pixelId }) {
  const pathname = usePathname();
  const lastTrackedPath = useRef(null);

  useEffect(() => {
    if (!pixelId || !pathname) return;
    if (lastTrackedPath.current === pathname) return;
    lastTrackedPath.current = pathname;

    // 1. PageView (deduplicated between browser pixel + CAPI)
    trackMetaEvent("PageView");

    // 2. Page-specific ViewContent events for "/" and "/onboarding"
    if (pathname === "/" || pathname === "/audit") {
      trackMetaEvent("ViewContent", {
        content_name: "Free Menu Audit & 3-Dish Preview",
        content_category: "menu_audit",
        content_ids: ["free-menu-audit"],
        content_type: "product",
        value: 0,
        currency: "INR",
      });
    } else if (pathname === "/onboarding") {
      trackMetaEvent("ViewContent", {
        content_name: "All-in-One 4-Platform Onboarding",
        content_category: "onboarding",
        content_ids: ["platform-onboarding"],
        content_type: "product",
        value: 5999,
        currency: "INR",
      });
    }
  }, [pathname, pixelId]);

  if (!pixelId) return null;

  return (
    <>
      <Script
        id="meta-pixel-base"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${pixelId}');
          `,
        }}
      />
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}
