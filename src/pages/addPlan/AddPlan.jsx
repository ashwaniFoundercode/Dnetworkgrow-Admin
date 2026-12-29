// Add / Edit Plan page using react-hook-form with live plan preview card
import { Controller, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { CheckCircle2, Crown } from "lucide-react";
import PageTransition from "../../component/reusableComponent/pageTransition";
import PageHeader from "../../component/reusableComponent/pageHeader";
import Card from "../../component/reusableComponent/card";
import Input from "../../component/reusableComponent/input";
import Toggle from "../../component/reusableComponent/toggle";
import Checkbox from "../../component/reusableComponent/checkbox";
import Button from "../../component/reusableComponent/button";
import { formatCurrency } from "../../component/reusableComponent/format";
import { buildRules } from "../../Validator/formValidator";
import { ROUTES } from "../../data/shared/appData";
import { showSuccessToast } from "../../component/reusableComponent/toastMessage/toast";
import { PLANS_DATA } from "../../data/shared/plansData";
import { DEFAULT_PLAN_FORM, PLAN_FEATURES_LIST } from "../../data/addPlan/addPlanData";

export default function AddPlan() {
  const { id } = useParams();
  const navigate = useNavigate();
  const existingPlan = id ? PLANS_DATA.find((p) => p.id === id) : null;

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: existingPlan
      ? {
          name: existingPlan.name,
          price: String(existingPlan.price),
          validity: String(existingPlan.validity),
          description: existingPlan.description,
          popular: existingPlan.popular,
          status: existingPlan.status,
          features: PLAN_FEATURES_LIST.slice(0, 7),
        }
      : DEFAULT_PLAN_FORM,
  });

  const form = watch();
  const allSelected = form.features.length === PLAN_FEATURES_LIST.length;
  const someSelected = form.features.length > 0 && !allSelected;

  function toggleSelectAll() {
    setValue("features", allSelected ? [] : [...PLAN_FEATURES_LIST]);
  }

  function toggleFeature(feature) {
    const exists = form.features.includes(feature);
    setValue(
      "features",
      exists
        ? form.features.filter((f) => f !== feature)
        : [...form.features, feature]
    );
  }

  function onSubmit() {
    showSuccessToast(
      existingPlan ? "Plan updated successfully" : "Plan created successfully"
    );
    navigate(ROUTES.PLANS);
  }

  return (
    <PageTransition className="space-y-3.5">
      <PageHeader
        title={existingPlan ? "Edit Plan" : "Add New Plan"}
        onBack={() => navigate(ROUTES.PLANS)}
      />

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-8 space-y-4">
          <Card title="Plan Details">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <Controller
                name="name"
                control={control}
                rules={buildRules({ label: "Plan Name", required: true })}
                render={({ field }) => (
                  <Input
                    label="Plan Name"
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Enter plan name"
                    error={errors.name?.message}
                  />
                )}
              />
              <Controller
                name="price"
                control={control}
                rules={buildRules({ label: "Plan Price", required: true })}
                render={({ field }) => (
                  <Input
                    label="Plan Price (₹)"
                    type="number"
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="799"
                    error={errors.price?.message}
                  />
                )}
              />
              <Controller
                name="validity"
                control={control}
                rules={buildRules({ label: "Validity", required: true })}
                render={({ field }) => (
                  <Input
                    label="Validity (Days)"
                    type="number"
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="30"
                    error={errors.validity?.message}
                  />
                )}
              />
            </div>

            <Controller
              name="description"
              control={control}
              rules={buildRules({ label: "Short Description", required: true })}
              render={({ field }) => (
                <Input
                  label="Short Description"
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Track your prospects and goals."
                  error={errors.description?.message}
                  className="mt-3.5"
                />
              )}
            />

            <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-2">
              <div className="flex items-center gap-3">
                <span className="text-[13px] font-semibold text-heading">Most Popular</span>
                <Controller
                  name="popular"
                  control={control}
                  render={({ field }) => (
                    <Toggle checked={field.value} onChange={field.onChange} />
                  )}
                />
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[13px] font-semibold text-heading">Plan Status</span>
                <div className="inline-flex rounded-md border border-line overflow-hidden">
                  {["Active", "Inactive"].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setValue("status", st)}
                      className={`px-4 py-1.5 text-[12.5px] font-semibold cursor-pointer transition-colors ${
                        form.status === st
                          ? "bg-primary text-white"
                          : "bg-surface text-muted hover:text-heading"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          <Card
            title="Select Plan Features"
            headerRight={
              <Checkbox
                checked={allSelected}
                indeterminate={someSelected}
                onChange={toggleSelectAll}
                label="Select All"
              />
            }
          >
            <div className="divide-y divide-line">
              {PLAN_FEATURES_LIST.map((feature) => (
                <div key={feature} className="py-2.5">
                  <Checkbox
                    checked={form.features.includes(feature)}
                    onChange={() => toggleFeature(feature)}
                    label={feature}
                  />
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-4 space-y-3.5">
          <Card title="Live Plan Preview">
            <div className="relative rounded-xl border-2 border-secondary bg-surface p-5 pt-7 text-center">
              {form.popular ? (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-secondary text-white text-[11px] font-bold px-3.5 py-0.5 rounded-full">
                  Most Popular
                </span>
              ) : null}

              <div className="flex justify-center text-secondary mb-1.5">
                <Crown size={28} />
              </div>

              <h3 className="text-[22px] font-bold text-heading">
                {form.name || "Plan Name"}
              </h3>
              <p className="text-[12.5px] text-muted mt-1">
                {form.description || "Plan description"}
              </p>

              <p className="text-[30px] font-bold text-heading mt-3">
                {formatCurrency(Number(form.price) || 0)}{" "}
                <span className="text-[13px] font-normal text-muted">
                  / {form.validity || 0} Days
                </span>
              </p>

              <div className="mt-4 pt-4 border-t border-line space-y-2 text-left">
                {form.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-2 text-[12.5px] text-heading">
                    <CheckCircle2 size={15} className="text-success shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <Button fullWidth className="mt-5">
                Select Plan
              </Button>
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" fullWidth onClick={() => navigate(ROUTES.PLANS)}>
              Cancel
            </Button>
            <Button type="submit" fullWidth>
              Save Plan
            </Button>
          </div>
        </div>
      </form>
    </PageTransition>
  );
}
