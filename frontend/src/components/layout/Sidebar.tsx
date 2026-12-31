import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Mail,
  MessageSquare,
  Megaphone,
  CalendarClock,
  History,
  UserMinus,
  Webhook,
  Radio,
} from "lucide-react";

const navigation = [
  {
    title: "Overview",
    items: [
      { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "Management",
    items: [
      { name: "Contacts", path: "/contacts", icon: Users },
      { name: "Email Templates", path: "/email-templates", icon: Mail },
      {
        name: "WhatsApp Templates",
        path: "/whatsapp-templates",
        icon: MessageSquare,
      },
      { name: "Campaigns", path: "/campaigns", icon: Megaphone },
      {
        name: "Scheduled Messages",
        path: "/scheduled-messages",
        icon: CalendarClock,
      },
    ],
  },
  {
    title: "Monitoring",
    items: [
      { name: "Message History", path: "/message-history", icon: History },
      { name: "Unsubscribes", path: "/unsubscribes", icon: UserMinus },
      { name: "Webhooks", path: "/webhooks", icon: Webhook },
    ],
  },
];

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r bg-white">
      <div className="flex h-16 items-center gap-3 border-b px-6">
        <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Radio size={21} />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-tight">MediaConnect</h1>
          <p className="text-xs text-muted-foreground">
            Automation Platform
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-6">
        {navigation.map((group) => (
          <div key={group.title}>
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {group.title}
            </p>

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`
                    }
                  >
                    <Icon size={18} />
                    {item.name}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t p-4">
        <p className="text-xs text-muted-foreground">
          MediaConnect © 2026
        </p>
      </div>
    </aside>
  );
}