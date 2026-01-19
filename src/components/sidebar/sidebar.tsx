import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import { Link, useRouterState } from '@tanstack/react-router'
import { LogOut } from 'lucide-react'
import { RocketIcon } from '../common/icons'
import { navItems } from '../data/sidebar-link'

const AppSidebar = () => {
  const router = useRouterState()
  const currentPath = router.location.pathname
  return (
    <Sidebar collapsible="icon" className="bg-white">
      <SidebarHeader className="h-18 justify-center">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" className="mt-3 pointer-events-none">
              <div className="aspect-square size-8 items-center justify-center rounded-lg group-data-[collapsible=icon]:flex hidden">
                <RocketIcon />
              </div>
              <div className="flex bg-primary rounded-3xl p-6 text-white items-center gap-2 group-data-[collapsible=icon]:hidden">
                Logo
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive = currentPath.startsWith(item.href)
                return (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton
                      asChild
                      tooltip={item.label}
                      isActive={isActive}
                      className="group/menu h-auto py-3 !px-3 hover:bg-primary transition-colors duration-200 data-[active=true]:bg-primary"
                    >
                      <Link to={item.href} className="flex items-center gap-2">
                        <item.icon
                          className={`transition-colors duration-200 ${
                            isActive
                              ? 'text-white'
                              : 'text-[#667085] group-hover/menu:text-white'
                          }`}
                        />
                        <span
                          className={`font-medium transition-colors ${
                            isActive
                              ? 'text-white'
                              : 'text-[#344054] group-hover/menu:text-white'
                          }`}
                        >
                          {item.label}
                        </span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="group/menu cursor-pointer h-auto py-3 px-3! hover:border-red-600 hover:bg-transparent border-transparent border transition-colors duration-200 data-[active=true]:bg-primary"
              tooltip="Help & Support"
            >
              <LogOut className="text-[#667085] group-hover/menu:text-red-600" />
              <span className="text-[#344054] group-hover/menu:text-red-600 font-medium">
                Logout
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}

export default AppSidebar
