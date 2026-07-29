import { useState } from 'react';

const tabs = ['Account', 'Transactions and Balances', 'API', 'Connected accounts', 'Stripe updates'];

const accountData = [
  {
    heading: 'Risk and compliance',
    columns: ['Push', 'Email', 'SMS'],
    items: [
      { label: 'Account status information requests', checked: [true, false, false] },
      { label: 'Unusual activity on your account', checked: [true, false, false] },
      { label: 'Payout capability issues', checked: [true, false, false] },
      { label: 'Fraud investigations on your account', checked: [true, false, false] },
      { label: 'Balance collection notice', checked: [true, false, false] },
      { label: 'Reserve-related information needed', checked: [true, false, false] },
    ],
  },
  {
    heading: 'Updates',
    columns: ['Email', 'Push', 'SMS'],
    items: [
      { label: 'Email domain verifications', checked: [true, false, false] },
      { label: 'Service provider list changes', checked: [true, false, false] },
      { label: 'Daily account activity digest', checked: [true, true, false] },
    ],
  },
  {
    heading: 'Team management',
    columns: ['Email', 'Push', 'SMS'],
    items: [
      { label: 'Single sign-on settings and domain changes', checked: [false, false, false], disabled: [false, false, true] },
      { label: 'Note mentions by teammates', checked: [false, false, false], disabled: [false, false, true] },
      { label: 'Team member changes on your account', checked: [false, false, false], disabled: [false, false, true] },
      { label: 'Team settings changes', checked: [false, false, false], disabled: [false, false, true] },
    ],
  },
];

const transactionsData = [
  {
    heading: 'Payments',
    columns: ['Email', 'Push', 'SMS'],
    items: [
      { label: 'Successful payments', checked: [true, false, false] },
      { label: 'Payment disputes or resolutions', checked: [true, false, false] },
      { label: 'Issuing disputes', checked: [true, false, false] },
      { label: 'Radar fraud detection', checked: [true, false, false] },
      { label: 'Payments with elevated risk (by Stripe or custom rules)', checked: [true, false, false] },
      { label: 'New payment method added or configured', checked: [true, false, false] },
      { label: 'PayPal transactions issues', checked: [true, false, false] },
      { label: 'Invoices processing issues', checked: [true, false, false] },
      { label: 'Paper check processing issues', checked: [true, false, false] },
      { label: 'Unexpected refunds outside of Stripe', checked: [true, false, false] },
    ],
  },
  {
    heading: 'Balances',
    columns: ['Email', 'Push', 'SMS'],
    items: [
      { label: 'Negative account balance', checked: [true, false, false] },
      { label: 'Top-up status changes', checked: [true, false, false] },
      { label: 'Issuing balance changes', checked: [true, true, false] },
      { label: 'Issuing reserve limit met or a postfunding event occurs', checked: [true, true, false] },
      { label: 'New Stripe Climate orders', checked: [true, true, false] },
    ],
  },
  {
    heading: 'Payments risk and compliance',
    columns: ['Email', 'Push', 'SMS'],
    items: [
      { label: 'PCI compliance requirement reminders', checked: [false, false, false], disabled: [false, false, true] },
      { label: 'Card monitoring program updates', checked: [false, false, false], disabled: [false, false, true] },
    ],
  },
  {
    heading: 'Payouts',
    columns: ['Email', 'Push', 'SMS'],
    items: [
      { label: 'Payouts initiated', checked: [false, false, false], disabled: [false, false, true] },
      { label: 'Schedules or completed payouts updates', checked: [false, false, false], disabled: [false, false, true] },
    ],
  },
  {
    heading: 'Customers',
    columns: ['Email', 'Push', 'SMS'],
    items: [
      { label: 'New customers added to your account', checked: [false, false, false], disabled: [false, false, true] },
      { label: 'Customer cash balance updates', checked: [false, false, false], disabled: [false, false, true] },
    ],
  },
];

const apiData = [
  {
    heading: null,
    columns: ['Email', 'Push', 'SMS'],
    items: [
      { label: 'Upcoming Stripe API changes', checked: [true, false, false] },
      { label: 'API integration errors', checked: [true, false, false] },
      { label: 'API keys changes', checked: [true, false, false] },
      { label: 'Webhook failures', checked: [true, false, false] },
      { label: 'Custom domain integration changes', checked: [true, false, false] },
      { label: 'Installed App permission changes', checked: [true, false, false] },
      { label: 'Stripe Data Connector changes', checked: [true, false, false] },
      { label: 'Payments declined due to partner outage or Stripe outage', checked: [true, false, false] },
      { label: 'Stripe Connector for NetSuite updates', checked: [true, false, false] },
    ],
  },
];

const connectedAccountsData = [
  {
    heading: 'Connected accounts',
    columns: ['Email', 'Push', 'SMS'],
    items: [
      { label: 'New Dashboard account connections', checked: [true, false, false] },
      { label: 'Embedded apps integration changes', checked: [true, false, false] },
      { label: 'API keys changes', checked: [true, false, false] },
    ],
  },
  {
    heading: 'Financial activity',
    columns: ['Email', 'Push', 'SMS'],
    items: [
      { label: 'Application fees collected from connected accounts', checked: [true, false, false] },
      { label: 'Connected custom bank account changes', checked: [true, false, false] },
      { label: '1099-K report availability', checked: [true, false, false] },
    ],
  },
  {
    heading: 'Risk and compliance',
    columns: ['Email', 'Push', 'SMS'],
    items: [
      { label: 'Connected account onboarding errors', checked: [true, false, false] },
      { label: 'Restricted or soon to be restricted connected accounts alerts', checked: [true, false, false] },
      { label: 'Connected accounts with sanction concerns alerts', checked: [true, false, false] },
      { label: 'Potentially fraudulent connected account alerts', checked: [true, false, false] },
      { label: 'Prohibited or restricted businesses digest', checked: [true, false, false] },
      { label: 'Individual prohibited or restricted business alerts', checked: [true, false, false] },
      { label: 'Connected accounts matching Radar rules', checked: [true, false, false] },
    ],
  },
];

const stripeUpdatesData = [
  {
    heading: 'Product updates',
    columns: ['Email', 'Push', 'SMS'],
    items: [
      { label: 'Climate program statuses', checked: [true, false, false], disabled: [false, true, true] },
      { label: 'Billing onboarding tips', checked: [true, false, false], disabled: [false, true, true] },
      { label: 'Stripe Identity', checked: [true, false, false], disabled: [false, true, true] },
      { label: 'Stripe Payment Links', checked: [true, false, false], disabled: [false, true, true] },
      { label: 'Radar subscription changes', checked: [true, false, false], disabled: [false, true, true] },
      { label: 'Sigma subscription and data', checked: [true, false, false], disabled: [false, true, true] },
      { label: 'Data Pipeline subscription', checked: [true, false, false], disabled: [false, true, true] },
      { label: 'Stripe Atlas', checked: [true, false, false], disabled: [false, true, true] },
      { label: 'Invoice onboarding tips', checked: [true, false, false], disabled: [false, true, true] },
      { label: 'Opal account', checked: [true, false, false], disabled: [false, true, true] },
      { label: 'Terminal software releases or deployments', checked: [true, false, false], disabled: [false, true, true] },
    ],
  },
  {
    heading: 'Marketing',
    columns: ['Email', 'Push', 'SMS'],
    items: [
      { label: 'New features and product announcements', checked: [true, false, false] },
      { label: 'Opportunities to test and give feedback', checked: [true, false, false] },
      { label: 'Advice and news for your business', checked: [true, false, false] },
      { label: 'Invites to events and webinars', checked: [true, false, false] },
      { label: "News from Stripe's developer platform", checked: [true, false, false] },
      { label: 'Stripe Press books and author updates', checked: [true, false, false] },
      { label: "Stripe's sales team messages", checked: [true, false, false] },
      { label: 'Partner updates and resources', checked: [true, false, false] },
      { label: 'Stripe Atlas community news', checked: [true, false, false] },
      { label: 'Stripe and industry insights news', checked: [true, false, false] },
      { label: 'Stripe Capital messages', checked: [true, false, false] },
      { label: 'Advice for Startups', checked: [true, false, false] },
    ],
  },
];

const tabData = {
  'Account': accountData,
  'Transactions and Balances': transactionsData,
  'API': apiData,
  'Connected accounts': connectedAccountsData,
  'Stripe updates': stripeUpdatesData,
};

function Checkbox({ checked, disabled }) {
  return (
    <div className={`w-5 h-5 rounded border flex items-center justify-center ${
      disabled
        ? 'border-neutral-200 bg-neutral-100 cursor-not-allowed'
        : checked
          ? 'border-brand bg-brand cursor-pointer'
          : 'border-neutral-300 bg-surface cursor-pointer hover:border-neutral-400'
    }`}>
      {checked && (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2.5 6L5 8.5L9.5 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
    </div>
  );
}

function PreferenceSection({ section }) {
  return (
    <div className="mb-8">
      {section.heading && (
        <div className="flex items-center justify-between border-b border-border pb-3 mb-0">
          <h3 className="text-label-medium-emphasized text-default">{section.heading}</h3>
          <div className="flex items-center gap-0">
            {section.columns.map(col => (
              <span key={col} className="w-[52px] text-center text-label-small text-subdued">{col}</span>
            ))}
          </div>
        </div>
      )}
      {!section.heading && (
        <div className="flex items-center justify-end border-b border-border pb-3 mb-0">
          <div className="flex items-center gap-0">
            {section.columns.map(col => (
              <span key={col} className="w-[52px] text-center text-label-small text-subdued">{col}</span>
            ))}
          </div>
        </div>
      )}
      <div>
        {section.items.map((item, i) => (
          <div key={i} className="flex items-center justify-between py-2.5 border-b border-neutral-100">
            <span className="text-body-small text-default">{item.label}</span>
            <div className="flex items-center gap-0">
              {item.checked.map((isChecked, j) => (
                <div key={j} className="w-[52px] flex justify-center">
                  <Checkbox
                    checked={isChecked}
                    disabled={item.disabled?.[j] || false}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CommunicationPreferences() {
  const [activeTab, setActiveTab] = useState('Account');

  const sections = tabData[activeTab];

  return (
    <div>
      <div className="mb-1">
        <span className="text-brand text-body-small">Settings</span>
        <span className="text-subdued text-body-small mx-1.5">›</span>
      </div>
      <h1 className="text-heading-xlarge text-default mb-2">Communication preferences</h1>
      <p className="text-body-medium text-subdued mb-6">These preferences will only apply to your ACME Eats US notifications.</p>

      <div className="flex border-b border-border mb-8">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-label-medium cursor-pointer transition-colors relative whitespace-nowrap ${
              activeTab === tab
                ? 'text-default'
                : 'text-subdued hover:text-default'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-brand" />
            )}
          </button>
        ))}
      </div>

      <div className="max-w-[640px]">
        {sections.map((section, i) => (
          <PreferenceSection key={`${activeTab}-${i}`} section={section} />
        ))}
      </div>
    </div>
  );
}
