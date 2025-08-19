"use client";

import { NotificationItem } from "./NotificationItem";

const notifications = [
    {
        id: 1,
        type: "success",
        title: "Applyment Accepted",
        message: 'Your Applyment on "Build a AI-home assistant" Accepted',
        description:
          "You can spot the quest in your workspace. Don't forget to finish the bounty before the deadline ends",
        date: "1 March 2025, at 9:30AM",
      },
      {
        id: 2,
        type: "error",
        title: "Applyment Rejected",
        message: 'We’re sorry but you got rejected from your Applyment on "Fully Functionals Arduino"',
        description:
          "Don't worry, we'll find a bounty that suits you. Stay strong and keep trying :)",
        date: "13 February 2025, at 1:12PM",
      },
      {
        id: 3,
        type: "success",
        title: "Bounty Completed",
        message: "Yeayy!! you made it, Coin has been successfully added to your wallet",
        description: "Earn more coins and revive your spirit, thanks for your hard work",
        date: "8 February 2025, at 3:20AM",
      },
];

export default function NotifyList() {
  return (
    <div className="max-w-3xl mx-auto p-6">
    <h2 className="text-2xl font-bold text-white mb-4">Notifications</h2>

    {notifications.length === 0 ? (
      <p className="text-center text-gray-400">No notification yet</p>
    ) : (
      <div className="space-y-4">
        {notifications.map((notif) => (
          <NotificationItem key={notif.id} {...notif} />
        ))}
      </div>
    )}
  </div>
  );
}
