"use client";

import React from "react";
import Button from "./../root/Button";
import Image from "next/image";

interface DashboardNavbarProps {
  data: {
    id: number;
    first_name: string;
    last_name: string;
    avatar: string;
    email: string;
  };
}

const DashboardNavbar: React.FC<DashboardNavbarProps> = ({ data }) => {
  const handleLogout = async () => {
    try {
      await fetch("/api/logout", {
        method: "POST",
      });
      window.location.href = "/login";
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };
  return (
    <nav className="bg-success flex flex-row justify-between items-center w-full  top-0 start-0 border-b shadow-2xl px-10 py-3">
      <div>
        <h1>Dashboard</h1>
      </div>
      <div className="flex flex-row gap-3 items-center">
        <div className="flex flex-row items-center gap-3">
          <Image
            width={50}
            height={50}
            className="rounded-4xl"
            src={data?.avatar}
            alt="avatar"
          />
          <div>
            <h5 className="font-bold">{`${data?.first_name} ${data?.last_name}`}</h5>
            <p className="text-xs">{data?.email}</p>
          </div>
        </div>

        <Button
          onClick={handleLogout}
          className="bg-red-500 cursor-pointer text-white px-[20px] py-[10px] rounded-2xl"
        >
          Logout
        </Button>
      </div>
    </nav>
  );
};

export default DashboardNavbar;
