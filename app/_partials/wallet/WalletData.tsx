'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

const WalletData = () => {
  return (
    <div className="space-y-6">
      {/* Total Revenue Card */}
      <Card>
        <CardHeader>
          <CardTitle>Total Revenue</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold">50.000.000 IDR</p>
          <p className="text-sm text-muted-foreground">Current coins: 50.000 from last year</p>
          {/* <div className="h-32 bg-gray-800 rounded-md mt-4" /> */}
        </CardContent>
      </Card>
      
      {/* Bounties Table */}
      <Card>
        <CardHeader>
          <CardTitle>Bounties History</CardTitle>
          <p className="text-sm text-muted-foreground">Manage Your Payments</p>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Status</TableHead>
                <TableHead>Bounty ID</TableHead>
                <TableHead>Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bounties.map((bounty) => (
                <TableRow key={bounty.id}>
                  <TableCell>
                    <Checkbox /> {bounty.status}
                  </TableCell>
                  <TableCell>{bounty.id}</TableCell>
                  <TableCell>{bounty.amount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="flex justify-between mt-4">
           
            <div className="space-x-2">
              <Button variant="outline">Previous</Button>
              <Button variant="outline">Next</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const bounties = [
  { id: "4563122324", status: "Succes", amount: "1000coin" },
  { id: "4542187951", status: "Succes", amount: "900coin" },
  { id: "2598745136", status: "Succes", amount: "50coin" },
  { id: "5796746879", status: "Succes", amount: "100coin" },
];

export default WalletData;
