import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { Bell } from 'lucide-react'

const Header = () => {
  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    initials: 'JD',
    avatar: undefined,
  }

  const notifications = 3

  return (
    <header className="border-b bg-card">
      <div className="flex items-center justify-between px-3 py-3 h-16">
        <div className="flex items-center gap-2 flex-1 max-w-xl">
          <SidebarTrigger />{' '}
          <p className="font-semibold">Welcome back, Jhon!</p>
        </div>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger
              asChild
              className="shadow-none! outline-0! ring-0!"
            >
              <Button
                variant="outline"
                size="icon"
                className="relative rounded-full border-gray-200 size-8"
              >
                <Bell className="h-4 w-4" />
                {notifications > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute top-0 right-0 h-2 w-2 bg-[#FD853A] flex items-center justify-center p-0 text-xs"
                  ></Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <div className="max-h-96 overflow-y-auto">
                {[...Array(notifications)].map((_, i) => (
                  <DropdownMenuItem
                    key={i}
                    className="flex  items-center p-2 cursor-pointer"
                  >
                    <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                    <div>
                      <p className="font-medium text-sm">New notification</p>
                      <p className="text-xs text-muted-foreground">
                        {i + 1}h ago{' '}
                      </p>
                    </div>
                  </DropdownMenuItem>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="ghost" className="gap-2 hover:bg-transparent ps-0!">
            <Avatar className="h-8 w-8">
              {user.avatar && <AvatarImage src={user.avatar} alt={user.name} />}
              <AvatarFallback>{user.initials}</AvatarFallback>
            </Avatar>
            <div className="hidden md:flex flex-col items-start">
              <span className="text-sm font-medium">{user.name}</span>
            </div>
          </Button>
        </div>
      </div>
    </header>
  )
}

export default Header
