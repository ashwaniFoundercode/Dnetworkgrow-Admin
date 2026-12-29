// Send Notification page using react-hook-form and formValidator
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Send, Users } from "lucide-react";
import {
  showErrorToast,
  showSuccessToast,
} from "../../component/reusableComponent/toastMessage/toast";
import PageTransition from "../../component/reusableComponent/pageTransition";
import PageHeader from "../../component/reusableComponent/pageHeader";
import Card from "../../component/reusableComponent/card";
import Input from "../../component/reusableComponent/input";
import Textarea from "../../component/reusableComponent/textarea";
import Button from "../../component/reusableComponent/button";
import SearchBox from "../../component/reusableComponent/searchBox";
import Checkbox from "../../component/reusableComponent/checkbox";
import UserCell from "../../component/reusableComponent/userCell";
import { buildRules } from "../../Validator/formValidator";
import { DEFAULT_NOTIFICATION, NOTIFICATION_USERS } from "../../data/notifications/notificationsData";

export default function Notifications() {
  const [selectedIds, setSelectedIds] = useState(DEFAULT_NOTIFICATION.selectedIds);
  const [search, setSearch] = useState("");
  const [sentNotice, setSentNotice] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: DEFAULT_NOTIFICATION.title,
      message: DEFAULT_NOTIFICATION.message,
    },
  });

  const filteredUsers = NOTIFICATION_USERS.filter((u) => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.id.toLowerCase().includes(q) ||
      u.mobile.toLowerCase().includes(q)
    );
  });

  const allSelected = selectedIds.length === NOTIFICATION_USERS.length;
  const someSelected = selectedIds.length > 0 && !allSelected;

  function toggleSelectAll() {
    setSelectedIds(allSelected ? [] : NOTIFICATION_USERS.map((u) => u.id));
  }

  function toggleUser(id) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function onSubmit() {
    if (selectedIds.length === 0) {
      showErrorToast("Please select at least one user");
      return;
    }
    setSentNotice(true);
    showSuccessToast("Notification sent successfully");
    setTimeout(() => setSentNotice(false), 2500);
  }

  return (
    <PageTransition className="space-y-3.5">
      <PageHeader title="Send Notification" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <Card title="Notification Details" className="lg:col-span-5">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Controller
              name="title"
              control={control}
              rules={buildRules({ label: "Notification Title", required: true })}
              render={({ field }) => (
                <Input
                  label="Notification Title"
                  required
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Enter notification title"
                  error={errors.title?.message}
                />
              )}
            />

            <Controller
              name="message"
              control={control}
              rules={buildRules({ label: "Message", required: true })}
              render={({ field }) => (
                <Textarea
                  label="Message"
                  required
                  rows={5}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Enter notification message"
                  error={errors.message?.message}
                />
              )}
            />

            <div className="rounded-lg bg-primary-light/55 px-4 py-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-2.5 text-[13.5px] font-semibold text-heading">
                <Users size={18} className="text-primary" />
                Selected Users
              </span>
              <span className="text-[18px] font-bold text-heading">
                {selectedIds.length}
              </span>
            </div>

            {sentNotice ? (
              <p className="text-[12.5px] font-semibold text-success">
                Notification sent to {selectedIds.length} users.
              </p>
            ) : null}

            <Button type="submit" fullWidth icon={<Send size={15} />} className="h-11">
              Send Notification
            </Button>
          </form>
        </Card>

        <Card title="Select Users" className="lg:col-span-7">
          <SearchBox
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, mobile number or member ID"
            className="mb-3"
          />

          <div className="flex items-center justify-between py-2.5 border-b border-line">
            <Checkbox
              checked={allSelected}
              indeterminate={someSelected}
              onChange={toggleSelectAll}
              label="Select All Users"
            />
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="text-[13px] font-semibold text-primary hover:underline cursor-pointer"
            >
              Clear Selection
            </button>
          </div>

          <div className="divide-y divide-line max-h-[370px] overflow-y-auto">
            {filteredUsers.map((user) => {
              const isChecked = selectedIds.includes(user.id);
              return (
                <div
                  key={user.id}
                  onClick={() => toggleUser(user.id)}
                  className={`flex items-center justify-between gap-3 py-2.5 px-2 cursor-pointer transition-colors ${
                    isChecked ? "bg-primary-light/35" : "hover:bg-page/50"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Checkbox checked={isChecked} onChange={() => toggleUser(user.id)} />
                    <UserCell avatar={user.avatar} name={user.name} subtext={user.id} />
                  </div>
                  <span className="text-[13px] text-heading shrink-0">{user.mobile}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </PageTransition>
  );
}
