// Send Notification page using react-hook-form and formValidator
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Send, Users } from "lucide-react";
import {
  showErrorToast,
  showSuccessToast,
} from "../../component/reusableComponent/toastMessage/toast";
import PageTransition from "../../component/reusableComponent/pageTransition";
import PageHeader from "../../component/reusableComponent/PageHeader";
import Card from "../../component/reusableComponent/card";
import Input from "../../component/reusableComponent/input";
import Textarea from "../../component/reusableComponent/textarea";
import Button from "../../component/reusableComponent/Button";
import SearchBox from "../../component/reusableComponent/searchBox";
import Checkbox from "../../component/reusableComponent/checkbox";
import UserCell from "../../component/reusableComponent/userCell";
import LoadingSpinner from "../../component/reusableComponent/LoadingSpinner/LoadingSpinner";
import { buildRules } from "../../Validator/formValidator";
import { getAllUsers } from "../../Queries/userManagement/getUserManagement";
import { sendNotification } from "../../Queries/notification/sendNotification";
import { DEFAULT_NOTIFICATION } from "../../data/notifications/notificationsData";

export default function Notifications() {
  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [search, setSearch] = useState("");
  const [sentNotice, setSentNotice] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadUsers() {
      setUsersLoading(true);
      try {
        const res = await getAllUsers();
        if (!active) return;
        const list = Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : [];
        setUsers(
          list.map((u) => ({
            id: String(u.id),
            name: u.name || "",
            mobile: u.mobile || u.phone || "",
            avatar: u.avatar || "",
          }))
        );
      } catch (err) {
        if (active) {
          showErrorToast(err.response?.data?.message || err.message || "Failed to load users");
        }
      } finally {
        if (active) setUsersLoading(false);
      }
    }
    loadUsers();
    return () => {
      active = false;
    };
  }, []);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: DEFAULT_NOTIFICATION.title,
      message: DEFAULT_NOTIFICATION.message,
    },
  });

  const filteredUsers = users.filter((u) => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.id.toLowerCase().includes(q) ||
      u.mobile.toLowerCase().includes(q)
    );
  });

  const allSelected = users.length > 0 && selectedIds.length === users.length;
  const someSelected = selectedIds.length > 0 && !allSelected;

  function toggleSelectAll() {
    setSelectedIds(allSelected ? [] : users.map((u) => u.id));
  }

  function toggleUser(id) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  async function onSubmit(data) {
    setSending(true);
    try {
      const payloadUserIds =
        allSelected || selectedIds.length === 0
          ? []
          : selectedIds.map((id) => Number(id));
      const res = await sendNotification({
        title: data.title.trim(),
        message: data.message.trim(),
        userIds: payloadUserIds,
      });
      setSentNotice(true);
      showSuccessToast(res?.message || "Notification scheduled successfully");
      reset({ title: "", message: "" });
      setSelectedIds([]);
      setTimeout(() => setSentNotice(false), 2500);
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to send notification"
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <PageTransition className="space-y-3.5">
      <LoadingSpinner show={sending} fullScreen size="lg" text="Sending Notification..." />
      {usersLoading ? (
        <div className="min-h-[65vh] flex items-center justify-center">
          <LoadingSpinner show={true} size="lg" text="Loading Users..." />
        </div>
      ) : (
        <>
          <PageHeader title="Send Notification" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* left  */}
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
        {/* right  */}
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
                  className={`flex items-center justify-between gap-3 py-2.5 px-2 cursor-pointer transition-colors ${isChecked ? "bg-primary-light/35" : "hover:bg-page/50"
                    }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span onClick={(e) => e.stopPropagation()}>
                      <Checkbox checked={isChecked} onChange={() => toggleUser(user.id)} />
                    </span>
                    <UserCell avatar={user.avatar} name={user.name} subtext={user.id} />
                  </div>
                  <span className="text-[13px] text-heading shrink-0">{user.mobile}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
        </>
      )}
    </PageTransition>
  );
}
