// Add / Edit Plan page using react-hook-form with live plan preview card
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { CheckCircle2, Crown } from "lucide-react";
import PageTransition from "../../component/reusableComponent/pageTransition";
import PageHeader from "../../component/reusableComponent/PageHeader";
import Card from "../../component/reusableComponent/card";
import Input from "../../component/reusableComponent/input";
import Toggle from "../../component/reusableComponent/toggle";
import Checkbox from "../../component/reusableComponent/checkbox";
import Button from "../../component/reusableComponent/Button";
import { formatCurrency } from "../../component/reusableComponent/format";
import { buildRules } from "../../Validator/formValidator";
import { ROUTES } from "../../data/shared/appData";
import LoadingSpinner from "../../component/reusableComponent/LoadingSpinner/LoadingSpinner";
import { getFeaturePlan } from "../../Queries/selectPlanFeatures/getFeaturesPlan";
import { createPlan } from "../../Queries/selectPlanFeatures/addPlan";
import { updatePlan } from "../../Queries/selectPlanFeatures/updatePlan";
import {
  showErrorToast,
  showSuccessToast,
} from "../../component/reusableComponent/toastMessage/toast";
import { DEFAULT_PLAN_FORM } from "../../data/addPlan/addPlanData";

export default function AddPlan() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const existingPlan = location.state?.plan || null;
  const isEditMode = Boolean(id);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: existingPlan
      ? {
        name: existingPlan.name || "",
        price: existingPlan.price !== undefined ? String(existingPlan.price) : "",
        validity:
          existingPlan.validityDays !== undefined
            ? String(existingPlan.validityDays)
            : "",
        description: existingPlan.shortDescription || "",
        popular: Boolean(existingPlan.isPopular),
        status: existingPlan.isActive ? "Active" : "Inactive",
        features: Array.isArray(existingPlan.features) ? existingPlan.features : [],
      }
      : DEFAULT_PLAN_FORM,
  });

  const [featuresList, setFeaturesList] = useState([]);
  const [featuresLoading, setFeaturesLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadFeatures() {
      setFeaturesLoading(true);
      try {
        const res = await getFeaturePlan();
        if (active) setFeaturesList(res);
      } catch (err) {
        if (active) {
          showErrorToast(err.response?.data?.message || err.message || "Failed to load plan features");
        }
      } finally {
        if (active) setFeaturesLoading(false);
      }
    }
    loadFeatures();
    return () => {
      active = false;
    };
  }, []);

  const form = watch();
  const featureKeys = featuresList.map((f, idx) => f?.key || `feature-${idx}`);
  const allSelected = featuresList.length > 0 && form.features.length === featuresList.length;
  const someSelected = form.features.length > 0 && !allSelected;

  function toggleSelectAll() {
    setValue("features", allSelected ? [] : [...featureKeys]);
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

  async function onSubmit(data) {
    setSaving(true);
    try {
      const payload = {
        name: data.name.trim(),
        price: Number(data.price),
        validityDays: Number(data.validity),
        shortDescription: data.description.trim(),
        isPopular: Boolean(data.popular),
        isActive: data.status === "Active",
        features: data.features,
      };
      if (id) {
        await updatePlan(id, payload);
        showSuccessToast("Plan updated successfully");
      } else {
        await createPlan(payload);
        showSuccessToast("Plan created successfully");
      }
      navigate(ROUTES.PLANS);
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to save plan"
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <PageTransition className="space-y-3.5">
      <LoadingSpinner
        show={saving}
        fullScreen
        size="lg"
        text={id ? "Updating Plan..." : "Saving Plan..."}
      />
      {featuresLoading ? (
        <div className="min-h-[65vh] flex items-center justify-center">
          <LoadingSpinner
            show={true}
            size="lg"
            text={isEditMode ? "Loading Plan..." : "Loading Features..."}
          />
        </div>
      ) : (
        <>
          <PageHeader
            title={isEditMode ? "Edit Plan" : "Add New Plan"}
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
                      className={`px-4 py-1.5 text-[12.5px] font-semibold cursor-pointer transition-colors ${form.status === st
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
            className={"whitespace-nowrap "}
            title="Select Plan Features"
            headerRight={
              <Checkbox
                className={`text-[12.5px] whitespace-nowrap`}
                checked={allSelected}
                indeterminate={someSelected}
                onChange={toggleSelectAll}
                label="Select All"
              />
            }
          >
            {featuresList.length === 0 ? (
              <p className="py-6 text-center text-[13px] text-muted">No features found.</p>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="divide-y divide-line"
              >
                {featuresList.map((feature, idx) => {
                  const featureKey = feature?.key || `feature-${idx}`;
                  const featureLabel = feature?.label || "";
                  return (
                    <motion.div
                      key={featureKey}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.18, delay: idx * 0.03 }}
                      className="py-2.5"
                    >
                      <Checkbox
                        checked={form.features.includes(featureKey)}
                        onChange={() => toggleFeature(featureKey)}
                        label={featureLabel}
                      />
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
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
        </>
      )}
    </PageTransition>
  );
}
