"use client";

import { useEffect, useState } from "react";
import { getData } from "./actions";
import { useSession, signOut } from "next-auth/react";
import loadingSection from "@/app/_partials/loadingSection";

export default function HomePage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { data: session, status } = useSession();

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getData();
        setUsers(data);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (status === "loading") {
    return (
      <div className="flex flex-col justify-center items-center h-screen w-screen bg-black text-white">
      {loadingSection()}
      </div>
    );
  }

  if (!session) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>You are not logged in</h1>
        <p>Please log in to access this page.</p>
        <h2>User List:</h2>
      {users.length > 0 ? (
        <table style={{ margin: "0 auto", borderCollapse: "collapse", width: "80%" }}>
          <thead>
            <tr>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>User ID</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Username</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>First Name</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Last Name</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>email</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Experience</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Plan</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Verified</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Developer</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.user_id}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.username}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.firstname}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.lastname}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.email}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.experience}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.plan}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                 {user.isverified ? "True" : "False"} 
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {user.isdev ? "True" : "False"}
                </td>
              </tr>
              
            ))}
          </tbody>
        </table>
      ) : (
        <p>No users found.</p>
      )}
    </div>
    );
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
     <h1>Welcome, {users.firstName} {users.lastName}!</h1>
      <p><strong>Name:</strong> {session.user?.name}</p>
        <p><strong>Email:</strong> {session.user?.email}</p>
         {/* Tombol Logout */}
      <button
        onClick={() => signOut()}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "#ff4d4f",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
      <h2>User List:</h2>
      {users.length > 0 ? (
        <table style={{ margin: "0 auto", borderCollapse: "collapse", width: "80%" }}>
          <thead>
            <tr>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>User ID</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Username</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>First Name</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Last Name</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Email</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Experience</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Plan</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Verified</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Developer</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.user_id}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.username}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.firstname}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.lastname}</td>
                <th style={{ border: "1px solid #ddd", padding: "8px" }}>{user.email}</th>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.experience}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.plan}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                 {user.isverified ? "True" : "False"} 
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {user.isdev ? "True" : "False"}
                </td>
              </tr>
              
            ))}
          </tbody>
        </table>
      ) : (
        <p>No users found.</p>
      )}
    </div>
  );
}
