import { motion } from 'framer-motion';
import { Bell, Database, RotateCcw, Sliders } from 'lucide-react';
import { useState } from 'react';
import { Card, CardHeader } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { usePortal } from '../context/portalStore';
import { PICKUP_SLOTS } from '../data/mockData';

function ToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <div>
        <p className="text-sm font-medium text-slate-900">{label}</p>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ${
          checked ? 'bg-brand-900' : 'bg-slate-200'
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition duration-200 ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}

export function SettingsPage() {
  const { settings, tickets, orders, updateSettings, resetDemoData } = usePortal();
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="mx-auto max-w-4xl space-y-6"
    >
      {/* Notification Preferences */}
      <Card>
        <CardHeader
          title="Notification Preferences"
          subtitle="Control alert channels inside this demonstration portal"
          action={<Bell className="h-4 w-4 text-slate-400" />}
        />
        <div className="divide-y divide-slate-100 px-5 py-1 sm:px-6">
          <ToggleRow
            label="Ticket Status Updates"
            description="Show notifications when a support ticket changes status or receives a staff reply."
            checked={settings.ticketStatusAlerts}
            onChange={(ticketStatusAlerts) => updateSettings({ ticketStatusAlerts })}
          />
          <ToggleRow
            label="Canteen Order Ready Alerts"
            description="Highlight when your demonstration pickup token is ready at the counter."
            checked={settings.canteenReadyAlerts}
            onChange={(canteenReadyAlerts) => updateSettings({ canteenReadyAlerts })}
          />
          <ToggleRow
            label="Institutional Email Mirror (Simulated)"
            description="Simulate forwarding high-priority alerts to your @smru.edu.in inbox."
            checked={settings.emailAlerts}
            onChange={(emailAlerts) => updateSettings({ emailAlerts })}
          />
          <ToggleRow
            label="Weekly Campus Announcement Digest"
            description="Bundle general campus circulars into a single weekly summary."
            checked={settings.announcementDigest}
            onChange={(announcementDigest) => updateSettings({ announcementDigest })}
          />
        </div>
      </Card>

      {/* Interface & Dining Defaults */}
      <Card>
        <CardHeader
          title="Workspace & Canteen Defaults"
          subtitle="Customize layout density and default ordering options"
          action={<Sliders className="h-4 w-4 text-slate-400" />}
        />
        <div className="space-y-4 p-5 sm:p-6">
          <div>
            <label
              htmlFor="default-slot"
              className="block text-xs font-semibold text-slate-700"
            >
              Default Canteen Pickup Window
            </label>
            <select
              id="default-slot"
              value={settings.defaultPickupSlot}
              onChange={(e) => updateSettings({ defaultPickupSlot: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 focus:outline-none sm:max-w-md"
            >
              {PICKUP_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <div className="divide-y divide-slate-100 border-t border-slate-100 pt-2">
            <ToggleRow
              label="Default Pure Veg Filter in Canteen"
              description="Automatically filter canteen menu items to Pure Veg when opening the Canteen module."
              checked={settings.vegFilterDefault}
              onChange={(vegFilterDefault) => updateSettings({ vegFilterDefault })}
            />
            <ToggleRow
              label="Compact Ticket List Density"
              description="Reduce vertical padding in Track Ticket cards to view more tickets at once."
              checked={settings.compactTables}
              onChange={(compactTables) => updateSettings({ compactTables })}
            />
          </div>
        </div>
      </Card>

      {/* Demonstration Data Management */}
      <Card>
        <CardHeader
          title="Prototype Demonstration Data"
          subtitle="Manage local browser persistence for management presentations"
          action={<Database className="h-4 w-4 text-slate-400" />}
        />
        <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="space-y-1">
            <p className="text-sm font-medium text-slate-900">Local Browser State</p>
            <p className="text-xs text-slate-500">
              Currently storing <span className="font-semibold text-slate-800">{tickets.length}</span>{' '}
              ticket(s) and <span className="font-semibold text-slate-800">{orders.length}</span>{' '}
              canteen order(s) locally via <code className="font-mono text-[11px]">localStorage</code>.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-100"
          >
            <RotateCcw className="h-4 w-4" />
            Reset All Demo Data
          </button>
        </div>
      </Card>

      {/* Confirm Reset Modal */}
      <Modal
        open={confirmResetOpen}
        onClose={() => setConfirmResetOpen(false)}
        title="Reset Demonstration Data?"
        subtitle="This restores the initial sample tickets, canteen orders, and portal preferences."
      >
        <div className="space-y-4">
          <p className="text-xs leading-relaxed text-slate-600">
            Any custom support tickets, canteen orders, or comments you created during this session
            will be replaced with the original SMRU prototype dataset.
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setConfirmResetOpen(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                resetDemoData();
                setConfirmResetOpen(false);
              }}
              className="rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-700"
            >
              Confirm Reset
            </button>
          </div>
        </div>
      </Modal>
    </motion.div>
  );
}
