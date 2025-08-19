"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface NotificationProps {
  type: "success" | "error";
  title: string;
  message: string;
  description: string;
  date: string;
}

export function NotificationItem({ type, title, message, description, date }: NotificationProps) {
  return (
    <Card className="bg-[#1E1E1E] text-white border border-gray-700">
      <CardHeader>
        <Badge
          className={`${
            type === "success" ? "!bg-green-600" : "!bg-red-600"
          } text-white px-3 py-1 rounded-md pointer-events-none hover:!bg-green-600 focus:!bg-green-600 active:!bg-green-600`}
        >
          {title}
        </Badge>
      </CardHeader>
      <CardContent>
        <p className="text-lg font-semibold">{message}</p>
        <p className="text-gray-400 text-sm mt-1">{description}</p>
        <p className="text-gray-500 text-xs mt-3">{date}</p>
      </CardContent>
    </Card>
  );
}
