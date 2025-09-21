"use client";

import { useState } from "react";
import { Briefcase, Building2, Settings } from "lucide-react";
import type { Application, UserType } from "@/types";
import applications from "../data/applications";
import UserSelector from "@/components/user-selector";
import ApplicationCard from "@/components/application-card";
import Image from "next/image";

export default function FloraNowHub() {
  const [selectedUser, setSelectedUser] = useState<UserType>("Admin");
const ENLogo = `${process.env.NODE_ENV === 'production' ? '/central-hub-demo' : ''}/logo_green_ar.svg`;  const filteredApplications = applications.filter((app) =>
    app.userAccess.includes(selectedUser)
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50 flex flex-col">
      {" "}
      {/* Header */}
      <header className="border-b border-border bg-card shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Image
                  src={ENLogo}
                  alt="FloraNow Logo"
                  width={200}
                  height={0}
                  style={{
                    height: "auto",
                  }}
                  priority
                  className="object-contain"
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <UserSelector
                selectedUser={selectedUser}
                onUserChange={setSelectedUser}
              />
            </div>
          </div>
        </div>
      </header>
      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 flex-1">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center space-x-3 mb-4 bg-white/60 backdrop-blur-sm rounded-full px-6 py-3 border border-green-100">
            <Briefcase className="w-5 h-5 text-primary" />
            <h1 className="text-2xl font-bold text-primary">
              FloraNow Application Hub
            </h1>
          </div>
          <h2 className="text-xl font-bold text-foreground mb-2">
            Welcome, {selectedUser}
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Access your applications and tools from the dashboard below. You
            have access to{" "}
            <span className="font-medium text-primary">
              {filteredApplications.length}
            </span>{" "}
            application{filteredApplications.length !== 1 ? "s" : ""}.
          </p>
        </div>

        {/* Application Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredApplications.map((app: Application) => (
            <ApplicationCard key={app.id} application={app} />
          ))}
        </div>

        {filteredApplications.length === 0 && (
          <div className="text-center py-12">
            <div className="mx-auto h-24 w-24 text-muted-foreground mb-4">
              <Settings className="h-full w-full" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">
              No applications available
            </h3>
            <p className="text-muted-foreground">
              The selected user type does not have access to any applications.
            </p>
          </div>
        )}
      </main>
      <footer className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-muted-foreground">
            © 2025 Floranow Flowers Marketing Co. Ltd. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
