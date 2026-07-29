import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useBasePath } from '../../contexts/BasePath';
import { NavItem, SubNavItem, SectionHeading, ExpandableNavItem } from '../../sail/Sidebar';
import { Icon } from '../../icons/SailIcons';

export default function SidebarNav() {
  const location = useLocation();
  const basePath = useBasePath();
  const [expandedSection, setExpandedSection] = useState(null);

  const isActive = (path) => location.pathname === (path ? `${basePath}/${path}` : basePath || '/');

  return (
    <>
      {/* Account Section */}
      <div className="hidden lg:flex p-1.5 -mx-0.5 rounded-lg items-center border-border hover:bg-offset gap-2 duration-100">
        <div className="size-[24px] rounded bg-brand flex items-center justify-center">
          <Icon name="platform" size="xsmall" className="text-white" />
        </div>
        <span className="text-default text-label-medium-emphasized">
          Acme Eats US
        </span>
        <Icon name="chevronDown" size="xsmall" className="text-icon-subdued ml-auto" />
      </div>

      {/* Main Navigation */}
      <div className="">
        <NavItem icon={<Icon name="home" size="small" fill="currentColor" />} label="Home" />
        <NavItem icon={<Icon name="arrowsLoop" size="small" fill="currentColor" />} label="Transactions" />
        <NavItem icon={<Icon name="person" size="small" fill="currentColor" />} label="Directory" />
      </div>

      {/* Products */}
      <div className="space-y-2">
        <SectionHeading label="Products" />
        <div className="">
          <ExpandableNavItem
            icon={<Icon name="platform" size="small" fill="currentColor" />}
            label="Connect"
            sectionId="connect"
            expandedSection={expandedSection}
            onToggle={setExpandedSection}
          >
            <SubNavItem label="Overview" />
            <SubNavItem label="Connected accounts" />
          </ExpandableNavItem>
          <ExpandableNavItem
            icon={<Icon name="wallet" size="small" fill="currentColor" />}
            label="Payments"
            sectionId="payments"
            expandedSection={expandedSection}
            onToggle={setExpandedSection}
          >
            <SubNavItem label="Overview" />
            <SubNavItem label="Disputes" />
          </ExpandableNavItem>
          <ExpandableNavItem
            icon={<Icon name="invoice" size="small" fill="currentColor" />}
            label="Billing"
            sectionId="billing"
            expandedSection={expandedSection}
            onToggle={setExpandedSection}
          >
            <SubNavItem label="Overview" />
            <SubNavItem label="Subscriptions" />
          </ExpandableNavItem>
          <ExpandableNavItem
            icon={<Icon name="barChart" size="small" fill="currentColor" />}
            label="Reporting"
            sectionId="reporting"
            expandedSection={expandedSection}
            onToggle={setExpandedSection}
          >
            <SubNavItem label="Reports" />
            <SubNavItem label="Sigma" />
          </ExpandableNavItem>
        </div>
      </div>
    </>
  );
}
