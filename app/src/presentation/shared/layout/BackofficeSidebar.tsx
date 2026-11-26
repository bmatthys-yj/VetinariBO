import {
  AppSidebar,
  SidebarBrand,
  SidebarFooter,
  SidebarNav,
  SidebarNavLink,
  ThemeSelector,
} from "@quinus-yj/vetinari-console-ui";
import { CalendarDays, Contact, LayoutDashboard } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";

const navigation = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/workshops", label: "Workshops", icon: CalendarDays },
  { to: "/leads", label: "Leads", icon: Contact },
] as const;

export function BackofficeSidebar() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <AppSidebar label="Backoffice sidebar" brand={<SidebarBrand name="VetinariBO" />}>
      <SidebarNav label="Backoffice navigation">
        {navigation.map(({ to, label, icon }) => {
          const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
          return (
            <SidebarNavLink
              key={to}
              label={label}
              icon={icon}
              active={active}
              renderLink={(props) => <Link to={to} {...props} />}
            />
          );
        })}
      </SidebarNav>
      <SidebarFooter
        caption={
          <>
            <p>Vetinari</p>
            <p className="mt-1 normal-case tracking-normal">Backoffice v0.1.0</p>
          </>
        }
      >
        <ThemeSelector side="top" align="end" />
      </SidebarFooter>
    </AppSidebar>
  );
}
