import { useEffect, useRef } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { Button, Dropdown, Tooltip } from "antd";
import { LogoutOutlined, MoonOutlined, SunOutlined, UserOutlined } from "@ant-design/icons";
import { session } from "../api";
import { useTheme } from "../useTheme";
import Brand from "./Brand";

// Watch the traffic, manage who may drive, try things out.
const GROUPS = [
  [
    { to: "/", label: "Overview" },
    { to: "/live", label: "Requests" },
    { to: "/tasks", label: "Tasks" },
    { to: "/topology", label: "Topology" },
  ],
  [
    { to: "/tenants", label: "Organizations & keys" },
    { to: "/providers", label: "Providers & models" },
    { to: "/usage", label: "Usage" },
    { to: "/audit", label: "Audit log" },
  ],
  [
    { to: "/playground", label: "Playground" },
    { to: "/chaos", label: "Chaos" },
  ],
];

// The guide sign over the road: brand, pages, account and theme switch.
export default function SignNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const nav = useRef<HTMLElement>(null);
  const { mode, toggle } = useTheme();
  const themeLabel = mode === "dark" ? "Switch to light theme" : "Switch to dark theme";
  const signOut = () => {
    session.clear();
    navigate("/login");
  };

  // On a narrow screen the pages scroll sideways; keep the current one in view.
  useEffect(() => {
    const active = nav.current?.querySelector<HTMLElement>(".active");
    if (nav.current && active) nav.current.scrollLeft = active.offsetLeft - nav.current.clientWidth / 2;
  }, [pathname]);

  return (
    <header className="sign">
      <Brand />
      <nav ref={nav} aria-label="Pages">
        {GROUPS.map((items) => (
          <div key={items[0].to} className="nav-group">
            {items.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === "/"} className="nav-item">
                {item.label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
      <div className="sign-end">
        <Dropdown
          trigger={["click"]}
          placement="bottomRight"
          menu={{ items: [{ key: "logout", icon: <LogoutOutlined />, label: "Sign out", onClick: signOut }] }}
        >
          <Button type="text" icon={<UserOutlined />} aria-label="Account">
            <span className="account-name">{session.name()}</span>
          </Button>
        </Dropdown>
        <Tooltip title={themeLabel}>
          <Button
            type="text"
            aria-label={themeLabel}
            icon={mode === "dark" ? <SunOutlined /> : <MoonOutlined />}
            onClick={toggle}
          />
        </Tooltip>
      </div>
    </header>
  );
}
