'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import React from "react";

const UserSetting = () => {
  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Settings Your Account</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg p-4 mb-4">
            <p className="text-sm font-semibold">Connected Account</p>
            <p className="text-sm text-muted-foreground">blenzstudios@gmail.co</p>
          </div>
          <div className="border rounded-lg p-4">
            <p className="text-sm font-semibold">Username</p>
            <p className="text-sm text-muted-foreground">Blenz Studio</p>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Applications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="border rounded-lg p-4 flex justify-between items-center cursor-pointer">
              <span>Manage Your Payment</span>
              <span>&gt;</span>
            </div>
            <div className="border rounded-lg p-4 flex justify-between items-center cursor-pointer">
              <span>Accounts Logs</span>
              <span>&gt;</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserSetting;
