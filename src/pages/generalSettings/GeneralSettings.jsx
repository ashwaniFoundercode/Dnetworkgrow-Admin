// General Settings page using react-hook-form and formValidator
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import { Lock, Wallet } from "lucide-react";
import {
  showErrorToast,
  showSuccessToast,
} from "../../component/reusableComponent/toastMessage/toast";
import LoadingSpinner from "../../component/reusableComponent/LoadingSpinner/LoadingSpinner";
import Select from "../../component/reusableComponent/select";
import { getWithdrawalSettings } from "../../Queries/generalSettings/getWithdrawalSettings";
import { editWithdrawalSettings } from "../../Queries/generalSettings/editWithdrawalSettings";
import { changePassword } from "../../Queries/generalSettings/changePassword";
import { ROUTES } from "../../constant/router";
import PageTransition from "../../component/reusableComponent/pageTransition";
import PageHeader from "../../component/reusableComponent/PageHeader";
import Card from "../../component/reusableComponent/card";
import Input from "../../component/reusableComponent/input";
import PasswordInput from "../../component/reusableComponent/passwordInput";
import Toggle from "../../component/reusableComponent/toggle";
import Button from "../../component/reusableComponent/Button";
import { buildRules, formValidators } from "../../Validator/formValidator";
import { INITIAL_WITHDRAWAL_SETTINGS } from "../../data/generalSettings/generalSettingsData";

export default function GeneralSettings() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);
  const [updatingPassword, setUpdatingPassword] = useState(false);

  const withdrawalForm = useForm({
    defaultValues: {
      ...INITIAL_WITHDRAWAL_SETTINGS,
      chargeType: "fixed",
      tdsChargeValue: "",
      gatewayChargeValue: "",
    },
  });

  useEffect(() => {
    let active = true;
    async function loadSettings() {
      setLoading(true);
      try {
        const res = await getWithdrawalSettings();
        if (!active) return;
        withdrawalForm.reset({
          minAmount: res?.minWithdrawal !== undefined ? String(res.minWithdrawal) : "",
          maxAmount: res?.maxWithdrawal !== undefined ? String(res.maxWithdrawal) : "",
          chargeType: res?.chargeType || "fixed",
          charges: res?.chargeValue !== undefined ? String(res.chargeValue) : "",
          tdsChargeValue: res?.tdsChargeValue !== undefined ? String(res.tdsChargeValue) : "",
          gatewayChargeValue:
            res?.gatewayChargeValue !== undefined ? String(res.gatewayChargeValue) : "",
          bankWithdrawal: Boolean(res?.bankEnabled),
          upiWithdrawal: Boolean(res?.upiEnabled),
          withdrawalSystem: Boolean(res?.systemEnabled),
        });
      } catch (err) {
        if (active) {
          showErrorToast(
            err.response?.data?.message || err.message || "Failed to load withdrawal settings"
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

  const passwordForm = useForm({
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  const newPasswordVal = passwordForm.watch("newPassword");

  async function onSaveSettings(data) {
    setSavingSettings(true);
    try {
      const payload = {
        minWithdrawal: Number(data.minAmount),
        maxWithdrawal: Number(data.maxAmount),
        chargeType: data.chargeType,
        chargeValue: Number(data.charges),
        tdsChargeValue: Number(data.tdsChargeValue),
        gatewayChargeValue: Number(data.gatewayChargeValue),
        bankEnabled: Boolean(data.bankWithdrawal),
        upiEnabled: Boolean(data.upiWithdrawal),
        systemEnabled: Boolean(data.withdrawalSystem),
      };
      await editWithdrawalSettings(payload);
      showSuccessToast("Withdrawal settings saved successfully");
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to save withdrawal settings"
      );
    } finally {
      setSavingSettings(false);
    }
  }

  async function onUpdatePassword(data) {
    setUpdatingPassword(true);
    try {
      const res = await changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
        confirmPassword: data.confirmPassword,
      });
      passwordForm.reset();
      showSuccessToast(
        res?.message || "Password changed successfully. Please log in again."
      );
      localStorage.removeItem("authToken");
      navigate(ROUTES.LOGIN, { replace: true });
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to update password"
      );
    } finally {
      setUpdatingPassword(false);
    }
  }

  return (
    <PageTransition className="space-y-3.5">
      <LoadingSpinner
        show={savingSettings || updatingPassword}
        fullScreen
        size="lg"
        text={updatingPassword ? "Updating Password..." : "Saving Settings..."}
      />
      {loading ? (
        <div className="min-h-[65vh] flex items-center justify-center">
          <LoadingSpinner show={true} size="lg" text="Loading Settings..." />
        </div>
      ) : (
        <>
          <PageHeader title="General Settings" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
            {/* Withdrawal Settings */}
            <Card>
              <div className="flex items-center gap-2.5 mb-4">
                <Wallet size={20} className="text-primary" />
                <h2 className="text-[18px] font-bold text-heading">Withdrawal Settings</h2>
              </div>

              <form onSubmit={withdrawalForm.handleSubmit(onSaveSettings)} className="space-y-3.5">
                <Controller
                  name="minAmount"
                  control={withdrawalForm.control}
                  rules={buildRules({ label: "Minimum Withdrawal Amount", required: true })}
                  render={({ field }) => (
                    <Input
                      label="Minimum Withdrawal Amount"
                      prefix="₹"
                      value={field.value}
                      onChange={field.onChange}
                      error={withdrawalForm.formState.errors.minAmount?.message}
                    />
                  )}
                />
                <Controller
                  name="maxAmount"
                  control={withdrawalForm.control}
                  rules={buildRules({ label: "Maximum Withdrawal Amount", required: true })}
                  render={({ field }) => (
                    <Input
                      label="Maximum Withdrawal Amount"
                      prefix="₹"
                      value={field.value}
                      onChange={field.onChange}
                      error={withdrawalForm.formState.errors.maxAmount?.message}
                    />
                  )}
                />
                <Controller
                  name="chargeType"
                  control={withdrawalForm.control}
                  render={({ field }) => (
                    <Select
                      label="Charge Type"
                      value={field.value}
                      onChange={field.onChange}
                      options={[
                        { label: "Fixed (₹)", value: "fixed" },
                        { label: "Percentage (%)", value: "percentage" },
                      ]}
                    />
                  )}
                />
                <Controller
                  name="charges"
                  control={withdrawalForm.control}
                  rules={buildRules({ label: "Withdrawal Charges", required: true })}
                  render={({ field }) => (
                    <Input
                      label="Withdrawal Charges"
                      prefix={withdrawalForm.watch("chargeType") === "percentage" ? "%" : "₹"}
                      value={field.value}
                      onChange={field.onChange}
                      error={withdrawalForm.formState.errors.charges?.message}
                    />
                  )}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Controller
                    name="tdsChargeValue"
                    control={withdrawalForm.control}
                    rules={buildRules({ label: "TDS Charge", required: true })}
                    render={({ field }) => (
                      <Input
                        label="TDS Charge"
                        prefix={withdrawalForm.watch("chargeType") === "percentage" ? "%" : "₹"}
                        value={field.value}
                        onChange={field.onChange}
                        error={withdrawalForm.formState.errors.tdsChargeValue?.message}
                      />
                    )}
                  />
                  <Controller
                    name="gatewayChargeValue"
                    control={withdrawalForm.control}
                    rules={buildRules({ label: "Gateway Charge", required: true })}
                    render={({ field }) => (
                      <Input
                        label="Gateway Charge"
                        prefix={withdrawalForm.watch("chargeType") === "percentage" ? "%" : "₹"}
                        value={field.value}
                        onChange={field.onChange}
                        error={withdrawalForm.formState.errors.gatewayChargeValue?.message}
                      />
                    )}
                  />
                </div>

                <div className="divide-y divide-line pt-1">
                  <div className="flex items-center justify-between py-2.5">
                    <span className="text-[13.5px] font-semibold text-heading">Bank Withdrawal</span>
                    <Controller
                      name="bankWithdrawal"
                      control={withdrawalForm.control}
                      render={({ field }) => <Toggle checked={field.value} onChange={field.onChange} />}
                    />
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <span className="text-[13.5px] font-semibold text-heading">UPI Withdrawal</span>
                    <Controller
                      name="upiWithdrawal"
                      control={withdrawalForm.control}
                      render={({ field }) => <Toggle checked={field.value} onChange={field.onChange} />}
                    />
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <span className="text-[13.5px] font-semibold text-heading">Withdrawal System</span>
                    <Controller
                      name="withdrawalSystem"
                      control={withdrawalForm.control}
                      render={({ field }) => <Toggle checked={field.value} onChange={field.onChange} />}
                    />
                  </div>
                </div>

                <Button type="submit" fullWidth disabled={savingSettings} className="h-11 mt-2">
                  {savingSettings ? "Saving..." : "Save Settings"}
                </Button>
              </form>
            </Card>

            {/* Change Password */}
            <Card>
              <div className="flex items-center gap-2.5 mb-4">
                <Lock size={20} className="text-primary" />
                <h2 className="text-[18px] font-bold text-heading">Change Password</h2>
              </div>

              <form onSubmit={passwordForm.handleSubmit(onUpdatePassword)} className="space-y-3.5">
                <Controller
                  name="currentPassword"
                  control={passwordForm.control}
                  rules={formValidators.password}
                  render={({ field }) => (
                    <PasswordInput
                      label="Current Password"
                      icon={null}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Enter current password"
                      error={passwordForm.formState.errors.currentPassword?.message}
                    />
                  )}
                />
                <Controller
                  name="newPassword"
                  control={passwordForm.control}
                  rules={formValidators.password}
                  render={({ field }) => (
                    <PasswordInput
                      label="New Password"
                      icon={null}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Enter new password"
                      error={passwordForm.formState.errors.newPassword?.message}
                    />
                  )}
                />
                <Controller
                  name="confirmPassword"
                  control={passwordForm.control}
                  rules={{
                    required: "Confirm password is required.",
                    validate: (val) => val === newPasswordVal || "Passwords do not match.",
                  }}
                  render={({ field }) => (
                    <PasswordInput
                      label="Confirm New Password"
                      icon={null}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Confirm new password"
                      error={passwordForm.formState.errors.confirmPassword?.message}
                    />
                  )}
                />

                <Button type="submit" fullWidth disabled={updatingPassword} className="h-11 mt-2">
                  {updatingPassword ? "Updating..." : "Update Password"}
                </Button>
              </form>
            </Card>
          </div>
        </>
      )}
    </PageTransition>
  );
}
