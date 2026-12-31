import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const messages = [
  {
    id: "MSG-001",
    recipient: "Rahul Sharma",
    channel: "Email",
    subject: "Weekly News Newsletter",
    status: "Delivered",
    date: "Dec 31, 2026",
  },
  {
    id: "MSG-002",
    recipient: "Priya Patel",
    channel: "WhatsApp",
    subject: "Breaking News Alert",
    status: "Delivered",
    date: "Dec 31, 2026",
  },
  {
    id: "MSG-003",
    recipient: "Amit Shah",
    channel: "Email",
    subject: "Daily News Digest",
    status: "Pending",
    date: "Dec 30, 2026",
  },
  {
    id: "MSG-004",
    recipient: "Neha Desai",
    channel: "WhatsApp",
    subject: "Festival Special Update",
    status: "Failed",
    date: "Dec 30, 2026",
  },
  {
    id: "MSG-005",
    recipient: "Karan Mehta",
    channel: "Email",
    subject: "Weekly News Newsletter",
    status: "Delivered",
    date: "Dec 29, 2026",
  },
];

const statusStyles: Record<string, string> = {
  Delivered: "bg-emerald-100 text-emerald-700",
  Pending: "bg-amber-100 text-amber-700",
  Failed: "bg-red-100 text-red-700",
};

export default function RecentMessages() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Messages</CardTitle>
        <CardDescription>
          Latest email and WhatsApp message activity
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="pb-3 font-medium">Recipient</th>
                <th className="pb-3 font-medium">Channel</th>
                <th className="pb-3 font-medium">Subject</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Date</th>
              </tr>
            </thead>

            <tbody>
              {messages.map((message) => (
                <tr key={message.id} className="border-b last:border-0">
                  <td className="py-4 font-medium">{message.recipient}</td>

                  <td className="py-4">{message.channel}</td>

                  <td className="py-4 text-muted-foreground">
                    {message.subject}
                  </td>

                  <td className="py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[message.status]}`}
                    >
                      {message.status}
                    </span>
                  </td>

                  <td className="py-4 text-muted-foreground">
                    {message.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}