import { AppSidebar } from '@/components/app-sidebar'
import { AppNavbar } from '@/components/app-navbar'

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="flex h-screen">
      <AppSidebar />
      <div className="flex-1 flex flex-col overflow-hidden md:ml-0">
        <AppNavbar />
        <main className="flex-1 overflow-auto p-6 md:ml-0">
          {children}
        </main>
      </div>
    </div>
  )
}
