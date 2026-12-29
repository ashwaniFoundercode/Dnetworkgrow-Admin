// Referral Commission Settings page using react-hook-form for Edit Commission modal
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pencil } from "lucide-react";
import { showSuccessToast } from "../../component/reusableComponent/toastMessage/toast";
import PageTransition from "../../component/reusableComponent/pageTransition";
import PageHeader from "../../component/reusableComponent/pageHeader";
import Card from "../../component/reusableComponent/card";
import Toggle from "../../component/reusableComponent/toggle";
import Radio from "../../component/reusableComponent/radio";
import Checkbox from "../../component/reusableComponent/checkbox";
import Button from "../../component/reusableComponent/button";
import Table from "../../component/reusableComponent/table";
import Badge from "../../component/reusableComponent/badge";
import Pagination from "../../component/reusableComponent/pagination";
import Modal from "../../component/reusableComponent/modal";
import Input from "../../component/reusableComponent/input";
import { formatCurrency } from "../../component/reusableComponent/format";
import { buildRules } from "../../Validator/formValidator";
import {
  INITIAL_COMMISSION_SETTINGS,
  INITIAL_PLAN_COMMISSIONS,
} from "../../data/referralCommission/referralCommissionData";

export default function ReferralCommission() {
  const [settings, setSettings] = useState(INITIAL_COMMISSION_SETTINGS);
  const [plans, setPlans] = useState(INITIAL_PLAN_COMMISSIONS);
  const [editTarget, setEditTarget] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: { commission: "" } });

  function openEdit(plan) {
    setEditTarget(plan);
    reset({ commission: String(plan.commission) });
  }

  function onSaveCommission(data) {
    if (!editTarget) return;
    setPlans((prev) =>
      prev.map((p) =>
        p.id === editTarget.id
          ? { ...p, commission: Number(data.commission) || 0 }
          : p
      )
    );
    setEditTarget(null);
    showSuccessToast("Commission updated successfully");
  }

  const columns = [
    { key: "name", label: "Plan Name", render: (row) => <span className="font-semibold">{row.name}</span> },
    { key: "price", label: "Plan Price", render: (row) => formatCurrency(row.price) },
    { key: "validity", label: "Validity", render: (row) => `${row.validity} Days` },
    { key: "commission", label: "Commission", render: (row) => formatCurrency(row.commission) },
    { key: "status", label: "Status", align: "center", render: (row) => <Badge status={row.status} /> },
    {
      key: "action",
      label: "Action",
      align: "center",
      render: (row) => (
        <Button size="sm" icon={<Pencil size={13} />} onClick={() => openEdit(row)}>
          Edit
        </Button>
      ),
    },
  ];

  return (
    <PageTransition className="space-y-3.5">
      <PageHeader title="Referral Commission Settings" />

      <Card>
        <div className="flex flex-wrap items-center gap-6 pb-4 border-b border-line">
          <div className="flex items-center gap-4 pr-6 border-r border-line">
            <span className="text-[13.5px] font-bold text-heading">Referral System</span>
            <Toggle
              checked={settings.referralEnabled}
              onChange={(val) => setSettings({ ...settings, referralEnabled: val })}
            />
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <span className="text-[13.5px] font-bold text-heading">Commission Type</span>
            <Radio
              name="commType"
              value="fixed"
              checked={settings.commissionType === "fixed"}
              onChange={(val) => setSettings({ ...settings, commissionType: val })}
              label="Fixed Amount (₹)"
            />
            <Radio
              name="commType"
              value="percentage"
              checked={settings.commissionType === "percentage"}
              onChange={(val) => setSettings({ ...settings, commissionType: val })}
              label="Percentage (%)"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
          <div className="flex flex-wrap items-center gap-5">
            <span className="text-[13.5px] font-bold text-heading">
              Commission Applicable On
            </span>
            <Checkbox
              checked={settings.applicableOn.newSubscription}
              onChange={(val) =>
                setSettings({
                  ...settings,
                  applicableOn: { ...settings.applicableOn, newSubscription: val },
                })
              }
              label="New Subscription"
            />
            <Checkbox
              checked={settings.applicableOn.renewal}
              onChange={(val) =>
                setSettings({
                  ...settings,
                  applicableOn: { ...settings.applicableOn, renewal: val },
                })
              }
              label="Subscription Renewal"
            />
            <Checkbox
              checked={settings.applicableOn.upgrade}
              onChange={(val) =>
                setSettings({
                  ...settings,
                  applicableOn: { ...settings.applicableOn, upgrade: val },
                })
              }
              label="Plan Upgrade"
            />
          </div>

          <Button>Save Settings</Button>
        </div>
      </Card>

      <Card title="Plan-Wise Commission">
        <Table columns={columns} rows={plans} />
        <Pagination
          currentPage={currentPage}
          totalPages={1}
          onPageChange={setCurrentPage}
          showingText={`Showing 1–${plans.length} of ${plans.length} plans`}
        />
      </Card>

      <Modal
        isOpen={Boolean(editTarget)}
        onClose={() => setEditTarget(null)}
        title={`Edit Commission — ${editTarget?.name || ""}`}
        width={420}
        footer={
          <>
            <Button variant="outline" onClick={() => setEditTarget(null)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit(onSaveCommission)}>Save</Button>
          </>
        }
      >
        <form onSubmit={handleSubmit(onSaveCommission)}>
          <Controller
            name="commission"
            control={control}
            rules={buildRules({ label: "Commission Amount", required: true })}
            render={({ field }) => (
              <Input
                label="Commission Amount (₹)"
                type="number"
                value={field.value}
                onChange={field.onChange}
                error={errors.commission?.message}
              />
            )}
          />
        </form>
      </Modal>
    </PageTransition>
  );
}
