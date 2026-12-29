// General Settings page using react-hook-form and formValidator
import { Controller, useForm } from "react-hook-form";
import { Lock, Wallet } from "lucide-react";
import { showSuccessToast } from "../../component/reusableComponent/toastMessage/toast";
import PageTransition from "../../component/reusableComponent/pageTransition";
import PageHeader from "../../component/reusableComponent/pageHeader";
import Card from "../../component/reusableComponent/card";
import Input from "../../component/reusableComponent/input";
import PasswordInput from "../../component/reusableComponent/passwordInput";
import Toggle from "../../component/reusableComponent/toggle";
import Button from "../../component/reusableComponent/button";
import { buildRules, formValidators } from "../../Validator/formValidator";
import { INITIAL_WITHDRAWAL_SETTINGS } from "../../data/generalSettings/generalSettingsData";

export default function GeneralSettings() {
  const withdrawalForm = useForm({
    defaultValues: INITIAL_WITHDRAWAL_SETTINGS,
  });

  const passwordForm = useForm({
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  const newPasswordVal = passwordForm.watch("newPassword");

  function onSaveSettings() {
    showSuccessToast("Withdrawal settings saved successfully");
  }

  function onUpdatePassword() {
    passwordForm.reset();
    showSuccessToast("Password updated successfully");
  }

  return (
    <PageTransition className="space-y-3.5">
      <PageHeader title="General Settings" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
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
              name="charges"
              control={withdrawalForm.control}
              rules={buildRules({ label: "Withdrawal Charges", required: true })}
              render={({ field }) => (
                <Input
                  label="Withdrawal Charges"
                  prefix="₹"
                  value={field.value}
                  onChange={field.onChange}
                  error={withdrawalForm.formState.errors.charges?.message}
                />
              )}
            />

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

            <Button type="submit" fullWidth className="h-11 mt-2">
              Save Settings
            </Button>
          </form>
        </Card>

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

            <Button type="submit" fullWidth className="h-11 mt-2">
              Update Password
            </Button>
          </form>
        </Card>
      </div>
    </PageTransition>
  );
}
