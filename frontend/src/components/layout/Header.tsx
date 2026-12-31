import { Bell, Search, UserRound, ChevronDown } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-8">
      <div className="flex w-full max-w-md items-center">
        <div className="relative w-full">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />

          <Input
            placeholder="Search anything..."
            className="h-10 border-none bg-muted pl-10 shadow-none focus-visible:ring-1"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative">
          <Bell size={19} />

          <span className="absolute right-2 top-2 size-2 rounded-full bg-red-500" />
        </Button>

        <div className="flex items-center gap-3 border-l pl-4">
          <Avatar className="size-9">
            <AvatarFallback>
              <UserRound size={18} />
            </AvatarFallback>
          </Avatar>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold">Admin User</p>
            <p className="text-xs text-muted-foreground">Administrator</p>
          </div>

          <ChevronDown size={16} className="text-muted-foreground" />
        </div>
      </div>
    </header>
  );
}