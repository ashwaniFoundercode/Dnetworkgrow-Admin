// User Details page with profile card, blue subscription card, stats, activity, referrals, and bank details
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "motion/react";
import {
  Ban,
  BarChart3,
  Clock,
  Crown,
  Landmark,
  Upload,
  Users,
  Wallet,
} from "lucide-react";
import PageTransition from "../../component/reusableComponent/pageTransition";
import { statGridVariants } from "../../component/reusableComponent/pageTransition/motionVariants";
import PageHeader from "../../component/reusableComponent/PageHeader";
import Button from "../../component/reusableComponent/Button";
import Card from "../../component/reusableComponent/card";
import Avatar from "../../component/reusableComponent/avatar";
import Badge from "../../component/reusableComponent/badge";
import StatCard from "../../component/reusableComponent/StatCard";
import Modal from "../../component/reusableComponent/Modal";
import LoadingSpinner from "../../component/reusableComponent/LoadingSpinner/LoadingSpinner";
import { formatCurrency } from "../../component/reusableComponent/format";
import { ROUTES } from "../../data/shared/appData";
import {
  showErrorToast,
  showSuccessToast,
} from "../../component/reusableComponent/toastMessage/toast";
import { getUserManagementDetail } from "../../Queries/userManagement/getUserManagementDetail";
import { blockUser } from "../../Queries/userManagement/blockUser";
import {
  BUSINESS_ACTIVITY,
  USER_DETAILS_STATS,
} from "../../data/userDetails/userDetailsData";

const ICON_MAP = { Wallet, Users, Upload, Clock };

function formatDateDisplay(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export default function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("Active");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [blocking, setBlocking] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadUser() {
      setLoading(true);
      try {
        const res = await getUserManagementDetail(id);
        if (!active) return;
        setUser(res);
        setStatus(res?.is_blocked ? "Blocked" : "Active");
      } catch (err) {
        if (active) {
          showErrorToast(err.response?.data?.message || err.message || "Failed to load user details");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    loadUser();
    return () => {
      active = false;
    };
  }, [id]);

  const isBlocked = status === "Blocked";

  async function handleToggleBlock() {
    const nextBlocked = !isBlocked;
    setBlocking(true);
    try {
      const res = await blockUser(id, nextBlocked);
      setStatus(nextBlocked ? "Blocked" : "Active");
      setConfirmOpen(false);
      showSuccessToast(
        res?.message ||
          (nextBlocked ? "User blocked successfully" : "User unblocked successfully")
      );
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to update user status"
      );
    } finally {
      setBlocking(false);
    }
  }

  const sub = user?.currentSubscription;
  const wallet = user?.wallet || {};
  const activity = user?.businessActivity || user?.activity || {};
  const refDetails = user?.referralDetails || {};
  const bank = user?.bankDetails || {};

  const referralRows = [
    { label: "Total Referrals", value: refDetails?.totalReferrals ?? "" },
    { label: "Paid Referrals", value: refDetails?.paidReferrals ?? "" },
    { label: "Pending Referrals", value: refDetails?.pendingReferrals ?? "" },
    {
      label: "Total Commission",
      value:
        refDetails?.totalCommission !== undefined && refDetails?.totalCommission !== null
          ? formatCurrency(refDetails.totalCommission)
          : "",
    },
  ];

  const bankRows = [
    { label: "Account Holder", value: bank?.accountHolder || "" },
    { label: "Bank Name", value: bank?.bankName || "" },
    { label: "Account Number", value: bank?.accountNumber || "" },
    { label: "IFSC Code", value: bank?.ifscCode || "" },
    { label: "UPI ID", value: bank?.upiId || "" },
  ];

  return (
    <PageTransition className="space-y-3.5">
      <LoadingSpinner
        show={blocking}
        fullScreen
        size="lg"
        text={isBlocked ? "Unblocking User..." : "Blocking User..."}
      />
      {loading ? (
        <div className="min-h-[65vh] flex items-center justify-center">
          <LoadingSpinner show={true} size="lg" text="Loading User Details..." />
        </div>
      ) : (
        <>
          <PageHeader
            title="User Details"
            onBack={() => navigate(ROUTES.USERS)}
            rightContent={
              <Button
                variant={isBlocked ? "successOutline" : "dangerOutline"}
                icon={<Ban size={15} />}
                onClick={() => setConfirmOpen(true)}
              >
                {isBlocked ? "Unblock User" : "Block User"}
              </Button>
            }
          />

          {/* Row 1: Profile Card + Blue Current Subscription Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
            <Card className="lg:col-span-7 flex flex-col justify-between">
              <div className="flex items-center gap-4">
                <Avatar src={user?.profilePhotoUrl || ""} name={user?.name || ""} size="xl" />
                <div>
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-[20px] font-bold text-heading">{user?.name || ""}</h2>
                    <Badge status={status} />
                  </div>
                  <p className="text-[13px] text-muted mt-0.5">{user?.id || ""}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-5 pt-4 border-t border-line">
                <div>
                  <p className="text-[11px] text-muted">Mobile Number</p>
                  <p className="text-[12.5px] font-semibold text-heading mt-0.5">{user?.mobile || ""}</p>
                </div>
                <div>
                  <p className="text-[11px] text-muted">Email Address</p>
                  <p className="text-[12.5px] font-semibold text-heading mt-0.5 truncate">{user?.email || ""}</p>
                </div>
                <div>
                  <p className="text-[11px] text-muted">Registration Date</p>
                  <p className="text-[12.5px] font-semibold text-heading mt-0.5">{formatDateDisplay(user?.registeredAt)}</p>
                </div>
                <div>
                  <p className="text-[11px] text-muted">Referral Code</p>
                  <p className="text-[12.5px] font-semibold text-heading mt-0.5">{user?.referral_code || user?.referralCode || ""}</p>
                </div>
                <div>
                  <p className="text-[11px] text-muted">Referred By</p>
                  <p className="text-[12.5px] font-semibold text-heading mt-0.5">{user?.referred_by || ""}</p>
                </div>
              </div>
            </Card>

            <div className="lg:col-span-5 relative overflow-hidden rounded-[12px] p-5 text-white bg-gradient-to-br from-[#0055ff] to-[#0036b0] shadow-sm flex flex-col justify-between">
              <svg
                viewBox="0 0 160 120"
                className="absolute top-0 right-0 w-40 h-32 opacity-20 pointer-events-none"
                fill="none"
              >
                <circle cx="150" cy="10" r="45" stroke="#ffffff" strokeWidth="1" />
                <circle cx="150" cy="10" r="70" stroke="#ffffff" strokeWidth="1" />
                <circle cx="150" cy="10" r="95" stroke="#ffffff" strokeWidth="1" />
                <circle cx="150" cy="10" r="120" stroke="#ffffff" strokeWidth="1" />
              </svg>

              <div className="relative z-10">
                <p className="text-[13px] font-semibold text-white/90">Current Subscription</p>
                <div className="flex items-center gap-2.5 mt-2">
                  <Crown size={20} fill="#f59e0b" className="text-[#f59e0b] shrink-0" />
                  <span className="text-[19px] font-bold">
                    {sub?.planName ? `${sub.planName} Plan` : "No Active Plan"}
                  </span>
                  {sub?.status ? (
                    <Badge status={sub.status === "active" ? "Active" : "Inactive"} />
                  ) : null}
                </div>
                <p className="text-[28px] font-bold mt-2">
                  {sub?.amount !== undefined ? formatCurrency(Number(sub.amount)) : ""}{" "}
                  <span className="text-[14px] font-semibold text-white/90">
                    {sub?.validityDays ? `/ ${sub.validityDays} days` : ""}
                  </span>
                </p>
              </div>

              <div className="relative z-10 grid grid-cols-2 divide-x divide-white/25 mt-5">
                <div className="pr-4">
                  <p className="text-[11px] text-white/80">Activation Date</p>
                  <p className="text-[14px] font-bold mt-0.5">{formatDateDisplay(sub?.starts_at)}</p>
                </div>
                <div className="pl-5">
                  <p className="text-[11px] text-white/80">Expiry Date</p>
                  <p className="text-[14px] font-bold mt-0.5">{formatDateDisplay(sub?.ends_at)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: 4 Stat Cards */}
          <motion.div
            variants={statGridVariants}
            initial="initial"
            animate="animate"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          >
            {USER_DETAILS_STATS.map((item) => {
              const IconComponent = ICON_MAP[item.icon] || Wallet;
              const rawVal = wallet?.[item.key];
              return (
                <StatCard
                  key={item.id}
                  icon={<IconComponent size={32} strokeWidth={1.7} />}
                  label={item.label}
                  value={rawVal !== undefined && rawVal !== null ? formatCurrency(rawVal) : ""}
                  tone={item.tone}
                />
              );
            })}
          </motion.div>

          {/* Row 3: Business Activity */}
          <Card>
            <div className="flex items-center gap-2 mb-3.5">
              <BarChart3 size={18} className="text-primary" />
              <h3 className="text-[15px] font-bold text-heading">Business Activity</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-line">
              {BUSINESS_ACTIVITY.map((act) => (
                <div key={act.id} className="py-2 px-3 text-center">
                  <p className="text-[11.5px] text-muted">{act.label}</p>
                  <p className="text-[22px] font-bold text-heading mt-1">
                    {activity?.[act.key] ?? ""}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          {/* Row 4: Referral Details & Bank/UPI Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            <Card>
              <div className="flex items-center gap-2 mb-3">
                <Users size={18} className="text-primary" />
                <h3 className="text-[15px] font-bold text-heading">Referral Details</h3>
              </div>
              <div className="divide-y divide-line">
                {referralRows.map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-2.5 text-[13px]">
                    <span className="text-muted">{item.label}</span>
                    <span className="font-semibold text-heading">{item.value}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <div className="flex items-center gap-2 mb-3">
                <Landmark size={18} className="text-primary" />
                <h3 className="text-[15px] font-bold text-heading">Bank &amp; UPI Details</h3>
              </div>
              <div className="divide-y divide-line">
                {bankRows.map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-2.5 text-[13px]">
                    <span className="text-muted">{item.label}</span>
                    <span className="font-semibold text-heading">{item.value}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <Modal
            isOpen={confirmOpen}
            onClose={() => setConfirmOpen(false)}
            title={isBlocked ? "Unblock User" : "Block User"}
            width={420}
            footer={
              <>
                <Button variant="outline" onClick={() => setConfirmOpen(false)}>
                  Cancel
                </Button>
                <Button
                  variant={isBlocked ? "successOutline" : "dangerOutline"}
                  onClick={handleToggleBlock}
                >
                  {isBlocked ? "Confirm Unblock" : "Confirm Block"}
                </Button>
              </>
            }
          >
            <p className="text-[13.5px] text-muted leading-relaxed">
              {isBlocked
                ? `Are you sure you want to unblock ${user?.name || "this user"}?`
                : `Are you sure you want to block ${user?.name || "this user"}? They will not be able to log in.`}
            </p>
          </Modal>
        </>
      )}
    </PageTransition>
  );
}
