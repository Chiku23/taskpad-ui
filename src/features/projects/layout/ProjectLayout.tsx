
import {
  useParams,
  Link,
  Outlet,
  useLocation,
} from "react-router-dom";

import { useLayoutEffect, useMemo, useRef, useState } from "react";

import { Icon } from "../../../components/ui/Icon";
import { Dropdown } from "../../../components/ui/Dropdown";
import { useGetProject } from "../hooks/useGetProject";

const NAV_ITEMS = [
  { id: "1", name: "Summary", path: "summary", icon: "globe" as const },
  { id: "2", name: "List", path: "list", icon: "table" as const },
  { id: "3", name: "Board", path: "board", icon: "column" as const },
  { id: "4", name: "Setting & members", path: "settings", icon: "settings" as const },
  { id: "5", name: "Backlog", path: "backlog", icon: "chart" as const },
];

export const ProjectLayout = () => {
  const location = useLocation();
  const { projectSlug } = useParams<{ projectSlug: string }>();

  const { projectData } = useGetProject(projectSlug || "");
  const project = projectData?.data?.project;

  const navRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);

  const [visibleCount, setVisibleCount] = useState(NAV_ITEMS.length);

  const activeItem = NAV_ITEMS.find((item) =>
    location.pathname.split("/").includes(item.path)
  );

  const { visibleItems, moreItems } = useMemo(() => {
    const primaryItems = NAV_ITEMS.slice(0, visibleCount);

    const visible =
      activeItem && !primaryItems.some((item) => item.id === activeItem.id)
        ? [...primaryItems.slice(0, -1), activeItem]
        : primaryItems;

    const more = NAV_ITEMS.filter(
      (item) => !visible.some((visibleItem) => visibleItem.id === item.id)
    );

    return { visibleItems: visible, moreItems: more };
  }, [visibleCount, activeItem]);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const measure = measureRef.current;

    if (!nav || !measure) return;

    const calculate = () => {
      const availableWidth = nav.clientWidth;
      const tabElements = Array.from(
        measure.querySelectorAll<HTMLElement>("[data-nav-item]")
      );

      const moreElement = measure.querySelector<HTMLElement>("[data-more]");

      if (!moreElement) return;

      const widths = tabElements.map(
        (element) => element.getBoundingClientRect().width
      );

      const moreWidth = moreElement.getBoundingClientRect().width;
      const gap = 16;

      const totalWidth =
        widths.reduce((sum, width) => sum + width, 0) +
        gap * (widths.length - 1);

      if (totalWidth <= availableWidth) {
        setVisibleCount(NAV_ITEMS.length);
        return;
      }

      // Reserve space for More.
      let usedWidth = moreWidth + gap;
      let count = 0;

      for (const width of widths) {
        if (usedWidth + width > availableWidth) break;

        usedWidth += width + gap;
        count++;
      }

      setVisibleCount(Math.max(1, count));
    };

    calculate();

    const observer = new ResizeObserver(calculate);
    observer.observe(nav);
    observer.observe(measure);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col bg-app-canvas min-h-screen">

      {/* Project Header */}
      <div className="sticky top-0 z-20 flex flex-col gap-2 border-b border-app-border bg-app-canvas pt-5 px-10">

        <div className="flex items-center text-text-main gap-1">
          <h1 className="text-2xl font-semibold capitalize">
            {project?.name}
          </h1>
        </div>

        {/* Navigation */}
        <nav className="flex items-center mt-4">

          <div
            ref={navRef}
            className="flex-1 min-w-0 overflow-hidden"
          >
            <ul className="flex items-center gap-4 whitespace-nowrap">

              {visibleItems.map((item) => {
                const isActive = activeItem?.id === item.id;

                return (
                  <li key={item.id} className="shrink-0">
                    <Link
                      to={item.path}
                      className={`
                        flex items-center gap-1.5 h-9
                        border-b-2 transition-colors
                        ${
                          isActive
                            ? "border-app-brand text-app-brand"
                            : "border-transparent text-text-muted hover:text-text-main"
                        }
                      `}
                    >
                      <Icon name={item.icon} size={16} />

                      <span className="text-sm font-semibold">
                        {item.name}
                      </span>
                    </Link>
                  </li>
                );
              })}

            </ul>
          </div>

          {/* More */}
          {moreItems.length > 0 && (
            <div className="shrink-0 ml-4">
              <Dropdown
                id="project-nav-more"
                trigger={
                  <>
                    <span>More</span>
                    <Icon name="angleDown" size={18} />
                  </>
                }
                triggerClassName="flex items-center gap-1 h-9 font-semibold text-sm text-text-muted cursor-pointer"
                dropdownClassName="absolute right-0 w-52 rounded-md border border-app-border bg-app-card shadow-lg"
              >
                {moreItems.map((item) => {
                  const isActive = activeItem?.id === item.id;

                  return (
                    <Link
                      key={item.id}
                      to={item.path}
                      className={`
                        flex items-center gap-2 px-3 py-2 text-sm
                        ${
                          isActive
                            ? "text-app-brand bg-app-item-active font-semibold"
                            : "text-text-muted hover:bg-app-card-hover"
                        }
                      `}
                    >
                      <Icon name={item.icon} size={16} />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </Dropdown>
            </div>
          )}
        </nav>

        {/* Hidden elements used for measuring tab widths */}
        <div
          ref={measureRef}
          aria-hidden="true"
          className="absolute invisible pointer-events-none flex items-center gap-4 whitespace-nowrap"
          style={{ top: 0, left: 0 }}
        >
          {NAV_ITEMS.map((item) => (
            <div
              key={item.id}
              data-nav-item
              className="flex items-center gap-1.5 px-1 h-9 text-sm font-semibold"
            >
              <Icon name={item.icon} size={16} />
              <span>{item.name}</span>
            </div>
          ))}

          <div data-more className="flex items-center gap-1 h-9 text-sm font-semibold">
            More
            <Icon name="angleDown" size={18} />
          </div>
        </div>

      </div>

      {/* Page Content */}
      <div className="p-10">
        <Outlet />
      </div>

    </div>
  );
};
