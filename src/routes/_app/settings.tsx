import { useReadOnly } from "@/client/features/team/readOnly";
import { CaretRightIcon } from "@phosphor-icons/react";
import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { isHostedClientAuthMode, usesBetterAuthClient } from "@/lib/auth-mode";
import { pageHead } from "@/client/lib/pageHead";
import {
  NavSeg,
  navLinkActive,
  WorkspacePage,
} from "@/client/features/settings/optic/layout";

export const Route = createFileRoute("/_app/settings")({
  head: () => pageHead("Settings"),
  component: SettingsLayout,
});

// Account-level settings, tabbed like project settings. Personal = the
// signed-in user (theme, API keys, analytics); Organization = the active org
// (team). Billing keeps its own page — it's linked from paywalls all over.
function SettingsLayout() {
  // Access / no-auth self-host has no memberships — the organization tab
  // would 404.
  const readOnly = useReadOnly();
  const hasOrganization = usesBetterAuthClient();
  // Self-host operators manage provider keys in-app; hosted provisions them.
  const hasIntegrations = !isHostedClientAuthMode();

  return (
    <WorkspacePage
      title="Settings"
      actions={
        !readOnly && (
          <Link className="o-ws-link" to="/ai">
            Agent setup
            <CaretRightIcon aria-hidden />
          </Link>
        )
      }
      nav={
        (hasOrganization || hasIntegrations) && !readOnly ? (
          <NavSeg label="Settings sections">
            <Link
              to="/settings"
              activeOptions={{ exact: true }}
              activeProps={navLinkActive}
            >
              Personal
            </Link>
            {hasIntegrations ? (
              <Link to="/settings/integrations" activeProps={navLinkActive}>
                Integrations
              </Link>
            ) : null}
            {hasOrganization ? (
              <Link to="/settings/organization" activeProps={navLinkActive}>
                Organization
              </Link>
            ) : null}
          </NavSeg>
        ) : null
      }
    >
      <Outlet />
    </WorkspacePage>
  );
}
