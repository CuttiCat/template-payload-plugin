import "@payloadcms/next/css"
import { handleServerFunctions, RootLayout } from "@payloadcms/next/layouts"
import type { ServerFunctionClient } from "payload"
import type { ReactNode } from "react"
import config from "@payload-config"
import { importMap } from "./admin/importMap.js"

type PayloadLayoutProps = {
  children: ReactNode
}

const serverFunction: ServerFunctionClient = async args => {
  "use server"
  return handleServerFunctions({
    ...args,
    config,
    importMap,
  })
}

const Layout = ({ children }: PayloadLayoutProps) => (
  <RootLayout config={config} importMap={importMap} serverFunction={serverFunction}>
    {children}
  </RootLayout>
)

export default Layout
