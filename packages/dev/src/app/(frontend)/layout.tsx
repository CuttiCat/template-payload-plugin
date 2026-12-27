import type { ReactNode } from "react"

type FrontendLayoutProps = {
  children: ReactNode
}

export default function Layout({ children }: FrontendLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
