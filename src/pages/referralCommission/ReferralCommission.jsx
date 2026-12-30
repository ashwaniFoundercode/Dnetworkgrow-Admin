// Referral Commission Settings page using react-hook-form for Edit Commission modal
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pencil } from "lucide-react";
import {
  showErrorToast,
  showSuccessToast,
} from "../../component/reusableComponent/toastMessage/toast";
import LoadingSpinner from "../../component/reusableComponent/LoadingSpinner/LoadingSpinner";
import { getReferralCommissionSettings } from "../../Queries/referralCommission/getReferralCommissionSettings";
import { saveReferralCommissionSettings } from "../../Queries/referralCommission/saveReferralCommissionSettings";
import { getPlanWiseCommission } from "../../Queries/referralCommission/getPlanWiseCommission";
import { updatePlanWiseCommission } from "../../Queries/referralCommission/updatePlanWiseCommission";
import FilterBar from "../../component/reusableComponent/filterBar";
import SearchBox from "../../component/reusableComponent/searchBox";
import Select from "../../component/reusableComponent/select";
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
  const [loading, setLoading] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);
  const [savingPlan, setSavingPlan] = useState(false);
  const [plans, setPlans] = useState(INITIAL_PLAN_COMMISSIONS);
  const [plansLoading, setPlansLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [editTarget, setEditTarget] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);


  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setCurrentPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    async function loadPlanWise() {
      setPlansLoading(true);
      try {
        const params = {
          page: currentPage,
          limit,
          ...(debouncedSearch.trim() ? { search: debouncedSearch.trim() } : {}),
          ...(statusFilter ? { status: statusFilter.toLowerCase() } : {}),
        };
        const res = await getPlanWiseCommission(params);
        if (!active) return;
        setPlans(Array.isArray(res?.data) ? res.data : []);
        const apiTotalPages = Math.max(1, Number(res?.pagination?.totalPages) || 1);
        setTotalPages(apiTotalPages);
        if (currentPage > apiTotalPages) setCurrentPage(apiTotalPages);
      } catch (err) {
        if (active) {
          showErrorToast(
            err.response?.data?.message || err.message || "Failed to load plan-wise commissions"
          );
        }
      } finally {
        if (active) setPlansLoading(false);
      }
    }
    loadPlanWise();
    return () => {
      active = false;
    };
  }, [currentPage, limit, debouncedSearch, statusFilter]);

  useEffect(() => {
    let active = true;
    async function loadSettings() {
      setLoading(true);
      try {
        const res = await getReferralCommissionSettings();
        if (active && res) {
          setSettings((prev) => ({
            ...prev,
            commissionType: res.commissionType || prev.commissionType,
            referralEnabled: res.referralEnabled ?? prev.referralEnabled,
            applicableOn: {
              newSubscription: res.newSubscription ?? prev.applicableOn.newSubscription,
              renewal: res.renewal ?? prev.applicableOn.renewal,
              upgrade: res.upgrade ?? prev.applicableOn.upgrade,
            },
          }));
        }
      } catch (err) {
        if (active) {
          showErrorToast(
            err.response?.data?.message || err.message || "Failed to load commission settings"
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    loadSettings();
    return () => {
      active = false;
    };
  }, []);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: { commission: "", status: false } });

  function openEdit(plan) {
    setEditTarget(plan);
    reset({
      commission: String(plan?.commissionValue ?? ""),
      status: plan?.status === "active",
    });
  }

  async function onSaveCommission(data) {
    if (!editTarget) return;
    setSavingPlan(true);
    try {
      const payload = {
        commissionValue: Number(data.commission) || 0,
        isEnabled: Boolean(data.status),
      };
      const res = await updatePlanWiseCommission(editTarget.durationId, payload);
      setPlans((prev) =>
        prev.map((p) =>
          p.durationId === editTarget.durationId
            ? {
              ...p,
              commissionValue: payload.commissionValue,
              commissionEnabled: payload.isEnabled,
              status: payload.isEnabled ? "active" : "inactive",
            }
            : p
        )
      );
      setEditTarget(null);
      showSuccessToast(res?.message || "Plan commission updated");
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to update plan commission"
      );
    } finally {
      setSavingPlan(false);
    }
  }

  function handleResetFilters() {
    setSearch("");
    setDebouncedSearch("");
    setStatusFilter("");
    setCurrentPage(1);
  }

  const columns = [
    {
      key: "planName",
      label: "Plan Name",
      render: (row) => <span className="font-semibold">{row?.planName || ""}</span>,
    },
    {
      key: "price",
      label: "Plan Price",
      render: (row) =>
        row?.price !== undefined && row?.price !== null ? formatCurrency(Number(row.price)) : "",
    },
    {
      key: "validityDays",
      label: "Validity",
      render: (row) => (row?.validityDays ? `${row.validityDays} Days` : ""),
    },
    {
      key: "commissionValue",
      label: "Commission",
      render: (row) => {
        if (row?.commissionValue === undefined || row?.commissionValue === null) return "";
        return settings.commissionType === "percentage"
          ? `${row.commissionValue}%`
          : formatCurrency(Number(row.commissionValue));
      },
    },
    {
      key: "status",
      label: "Status",
      align: "center",
      render: (row) => (
        <Badge status={row?.status === "active" ? "Active" : "Inactive"} />
      ),
    },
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

  if (loading) {
    return (
      <PageTransition className="min-h-[65vh] flex items-center justify-center">
        <LoadingSpinner show={true} size="lg" text="Loading Commission Settings..." />
      </PageTransition>
    );
  }

  async function handleSaveSettings() {
    setSavingSettings(true);
    try {
      const payload = {
        commissionType: settings.commissionType,
        referralEnabled: Boolean(settings.referralEnabled),
        newSubscription: Boolean(settings.applicableOn.newSubscription),
        renewal: Boolean(settings.applicableOn.renewal),
        upgrade: Boolean(settings.applicableOn.upgrade),
      };
      await saveReferralCommissionSettings(payload);
      showSuccessToast("Commission settings saved successfully");
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to save commission settings"
      );
    } finally {
      setSavingSettings(false);
    }


  }

  return (
    <PageTransition className="space-y-3.5">
      <LoadingSpinner
        show={savingSettings || savingPlan}
        fullScreen
        size="lg"
        text={savingPlan ? "Updating Commission..." : "Saving Settings..."}
      />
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

          <Button onClick={handleSaveSettings} disabled={savingSettings}>
            Save Settings
          </Button>
        </div>
      </Card>

      <Card title="Plan-Wise Commission">
        {/* <FilterBar onReset={handleResetFilters}>
          <SearchBox
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search plan name or price"
            className="w-full sm:w-[240px]"
          />
          <Select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            options={["Active", "Inactive"]}
            placeholder="Status"
            className="w-full sm:w-[140px]"
          />
        </FilterBar> */}

        {plansLoading ? (
          <div className="py-10 flex items-center justify-center">
            <LoadingSpinner show={true} size="md" text="Loading Plan Commissions..." />
          </div>
        ) : (
          <Table columns={columns} rows={plans} commissionType={settings?.commissionType} />
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => setCurrentPage(Math.max(1, Math.min(page, totalPages)))}
          rowsPerPage={limit}
          onRowsPerPageChange={(val) => {
            setLimit(val);
            setCurrentPage(1);
          }}
        />
      </Card>

      <Modal
        isOpen={Boolean(editTarget)}
        onClose={() => setEditTarget(null)}
        title={`Edit Commission — ${editTarget?.planName || ""}`}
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
        <form onSubmit={handleSubmit(onSaveCommission)} className="space-y-4">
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
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <div className="flex items-center justify-between pt-1">
                <span className="text-[13.5px] font-semibold text-heading">
                  Status (Active)
                </span>
                <Toggle checked={field.value} onChange={field.onChange} />
              </div>
            )}
          />
        </form>
      </Modal>
    </PageTransition>
  );
}
