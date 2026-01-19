import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import React from 'react'

type UserAvatarProps = {
  name: string
  avatar?: string
  children?: React.ReactNode
  hideNameOnMobile?: boolean
  className?: string
}

const UserAvatar = ({
  name,
  avatar,
  children,
  hideNameOnMobile,
  className,
}: UserAvatarProps) => {
  const fallback = name
    .split(' ')
    .slice(0, 2)
    .map((i) => i[0])

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Avatar>
        <AvatarImage src={avatar} className="size-9" />
        <AvatarFallback>{fallback}</AvatarFallback>
      </Avatar>
      <div
        className={cn('flex flex-col gap-0 w-full justify-start text-start', {
          'hidden md:flex': hideNameOnMobile,
        })}
      >
        <span className="text-sm text-foreground">{name}</span>
        {children}
      </div>
    </div>
  )
}

export default UserAvatar
