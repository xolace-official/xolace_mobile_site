"use client"

import Link from "next/link"
import { useStoreUrl } from "@/hooks/use-store-url"
import { GET_APP_LINK } from "@/lib/navigation"

// "Get the app" anywhere on the site: straight to the visitor's store on iPhone/iPad and Android (same tab, so the
// phone opens the store app), and to the home page's download section on anything else or before the device is known
export function GetAppLink({
  className,
  children = GET_APP_LINK.label,
}: {
  className?: string
  children?: React.ReactNode
}) {
  const storeUrl = useStoreUrl()
  if (storeUrl) {
    return (
      <a href={storeUrl} className={className}>
        {children}
      </a>
    )
  }
  return (
    <Link href={GET_APP_LINK.href} className={className}>
      {children}
    </Link>
  )
}
