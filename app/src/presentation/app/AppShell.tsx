import { Outlet } from "@tanstack/react-router";
import { AppLayout, SidebarProvider } from "@quinus-yj/vetinari-console-ui";
import { BackofficeSidebar } from "../shared/layout/BackofficeSidebar";

export function AppShell() {
  return (
    <SidebarProvider>
      <AppLayout label="VetinariBO" sidebar={<BackofficeSidebar />} topBar={<></>}>
        <Outlet />
      </AppLayout>
    </SidebarProvider>
  );
}
