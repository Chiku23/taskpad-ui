import { useState, useRef, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { SearchBar } from "../ui/SearchBar";
import { CreateTaskButton } from "../../features/issues/components/CreateTaskButton";
import { ProfileDropdown } from "../../features/auth/components/ProfilleDropdown";
import { Icon } from "../ui/Icon";

import { useOrgStore } from "../../stores/useOrgStore";
import { useOrganizations } from "../../features/organization/hooks/useOrganizations";
import { useModalStore } from "../../stores/useModalStore";

interface TopbarProps {
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
}

export const Topbar = ({ onToggleSidebar, isSidebarOpen }: TopbarProps) => {
  const navigate = useNavigate();
  const { orgSlug } = useParams<{ orgSlug: string }>();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { activeOrg } = useOrgStore();
  const { organizationsData } = useOrganizations();

  const organizations = organizationsData?.data.organizations ?? [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const switchOrg = (slug: string) => {
    setDropdownOpen(false);
    navigate(`/${slug}/dashboard`);
  };

  const openCreateOrg = () => {
    setDropdownOpen(false);
    useModalStore.getState().openModal("create_organization");
  };

  const currentOrgSlug = orgSlug || activeOrg?.slug || "";

  return (
    <header className="sticky top-0 z-40 w-full border-y border-app-border bg-app-topbar p-3">
      <div className="grid grid-cols-6 lg:grid-cols-3 items-center gap-x-2">
        {/* Left: Sidebar, Logo */}
        <div className="flex col-span-2 lg:col-span-1 min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleSidebar}
            title={isSidebarOpen ? "Close Sidebar" : "Open Sidebar"}
            aria-label={isSidebarOpen ? "Close Sidebar" : "Open Sidebar"}
            className="shrink-0 text-text-muted hover:opacity-80"
          >
            {isSidebarOpen ? (
              <Icon name="sidebarClose" className="size-5 sm:size-6" />
            ) : (
              <Icon name="sidebarOpen" className="size-5 sm:size-6" />
            )}
          </button>

          {/* Logo */}
          <div className="flex items-center gap-1 cursor-pointer shrink-0">
            <div className="size-8 bg-gradient-to-r from-blue-500 to-orange-500 flex items-center justify-center rounded-tr-lg rounded-bl-lg">
              <span className="text-black text-sm font-extrabold">
                TP
              </span>
            </div>

            <span className="text-lg font-bold tracking-tight text-text-main hidden md:flex">
              Task<span className="text-app-brand">Pad</span>
            </span>
          </div>
        </div>

        {/* Middle: Organization Dropdown, Search and Create Task */}
        <div className="col-span-3 lg:col-span-1 flex min-w-0 items-center gap-2">
          {/* Organization switcher */}
          <div className="relative min-w-0 border border-app-border bg-app-card rounded-full p-2 shrink-0" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="hidden md:flex flex max-w-full items-center gap-1.5 text-text-muted hover:opacity-80"
              title="Switch Organization"
            >
              <Icon name="organization" size={18} className="shrink-0" />

              <span className="max-w-20 truncate text-xs font-semibold sm:max-w-32 sm:text-sm">
                {activeOrg?.name ?? "…"}
              </span>

              <Icon name="angleDown" size={14} className="shrink-0" />
            </button>

            <button 
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex md:hidden">
              <Icon name="organization" size={18}/>
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 top-full z-50 mt-4 w-96 max-h-60 overflow-y-auto scrollbar-none rounded-sm border border-app-border bg-app-card shadow-xl">
                <p className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-widest text-text-ghost">
                  Your organizations
                </p>

                {organizations.map((org) => (
                  <button
                    key={org.id}
                    type="button"
                    onClick={() => switchOrg(org.slug)}
                    className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition-colors hover:bg-app-item-hover cursor-pointer ${
                      org.id === activeOrg?.id
                        ? "font-semibold text-text-main bg-app-input-bg"
                        : "text-text-muted"
                    }`}
                  >
                    <Icon name="organization" size={26} className="shrink-0 border p-1 rounded-full" />

                    <span className="truncate">{org.name}</span>

                    {org.id === activeOrg?.id && (
                      <span className="ml-auto rounded-full bg-green-500/40 px-1.5 py-0.5 text-[10px] text-white">
                        Active
                      </span>
                    )}
                  </button>
                ))}

                <div className="mt-1 border-t border-app-border pt-1">
                  <button
                    type="button"
                    onClick={openCreateOrg}
                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-text-muted transition-colors hover:bg-app-item-hover"
                  >
                    <Icon name="plus" size={16} />
                    Create organization
                  </button>
                </div>
              </div>
            )}
          </div>
          <div className="flex-1 hidden md:flex">
            <SearchBar 
            iconClassName="left-2"
            inputClassName="w-full text-sm pl-10 py-2" placeholder="Search..." />
          </div>

          <div className="flex md:hidden">
            <SearchBar 
            iconClassName="size-5"
            inputClassName="border w-0 text-center px-4.5 py-1.5"/>
          </div>

          <div className="shrink-0 justify-self-end">
            <CreateTaskButton slug={currentOrgSlug} />
          </div>
        </div>

        {/* Right: Notifications and Profile */}
        <div className="cols-span-1 flex items-center justify-self-end gap-2 text-text-muted hidden md:flex">
          <button
            type="button"
            title="Notifications"
            className="rounded-lg p-1.5 transition-colors hover:bg-app-item-hover cursor-pointer"
          >
            <Icon name="notification" size={19} />
          </button>

          <button
            type="button"
            title="Settings"
            className="hidden rounded-lg p-1.5 transition-colors hover:bg-app-item-hover sm:block cursor-pointer"
          >
            <Icon name="settings" size={19} />
          </button>

          <ProfileDropdown />
        </div>

        <div className="flex justify-self-end self-center md:hidden">
          <Icon name="ellipsis" size={20}/>
        </div>
      </div>
    </header>
  );
};
