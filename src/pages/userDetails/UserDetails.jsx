// User Details page with profile card, blue subscription card, stats, activity, referrals, and bank details
import { useState } from "react";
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
import { formatCurrency } from "../../component/reusableComponent/format";
import { ROUTES } from "../../data/shared/appData";
import { showSuccessToast } from "../../component/reusableComponent/toastMessage/toast";
import { getUserById } from "../../data/shared/usersData";
import {
  BANK_UPI_DETAILS,
  BUSINESS_ACTIVITY,
  REFERRAL_DETAILS,
  USER_DETAILS_STATS,
} from "../../data/userDetails/userDetailsData";

const ICON_MAP = { Wallet, Users, Upload, Clock };

export default function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = getUserById(id);

  const [status, setStatus] = useState(user.status);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const isBlocked = status === "Blocked";

  function handleToggleBlock() {
    const nextStatus = status === "Blocked" ? "Active" : "Blocked";
    setStatus(nextStatus);
    setConfirmOpen(false);
    showSuccessToast(
      nextStatus === "Blocked"
        ? "User blocked successfully"
        : "User unblocked successfully"
    );
  }

  return (
    <PageTransition className="space-y-3.5">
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
            <Avatar src={user.avatar} name={user.name} size="xl" />
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-[20px] font-bold text-heading">{user.name}</h2>
                <Badge status={status} />
              </div>
              <p className="text-[13px] text-muted mt-0.5">{user.id}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-5 pt-4 border-t border-line">
            <div>
              <p className="text-[11px] text-muted">Mobile Number</p>
              <p className="text-[12.5px] font-semibold text-heading mt-0.5">{user.mobile}</p>
            </div>
            <div>
              <p className="text-[11px] text-muted">Email</p>
              <p className="text-[12.5px] font-semibold text-heading mt-0.5 truncate">{user.email}</p>
            </div>
            <div>
              <p className="text-[11px] text-muted">Registered</p>
              <p className="text-[12.5px] font-semibold text-heading mt-0.5">{user.registeredFull}</p>
            </div>
            <div>
              <p className="text-[11px] text-muted">Referral Code</p>
              <p className="text-[12.5px] font-semibold text-heading mt-0.5">{user.id}</p>
            </div>
            <div>
              <p className="text-[11px] text-muted">Referred By</p>
              <p className="text-[12.5px] font-semibold text-heading mt-0.5">{user.referredBy}</p>
            </div>
          </div>
        </Card>

        <div className="lg:col-span-5 relative overflow-hidden rounded-[12px] p-5 text-white bg-gradient-to-br from-[#0055ff] to-[#0036b0] shadow-sm flex flex-col justify-between">
          {/* Top-right subtle concentric arcs */}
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
              <span className="text-[19px] font-bold">{user.plan} Plan</span>
              <Badge status="Active" />
            </div>
            <p className="text-[28px] font-bold mt-2">
              ₹599 <span className="text-[14px] font-semibold text-white/90">/ 30 days</span>
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-2 divide-x divide-white/25 mt-5">
            <div className="pr-4">
              <p className="text-[11px] text-white/80">Activation Date</p>
              <p className="text-[14px] font-bold mt-0.5">28 Dec 2026</p>
            </div>
            <div className="pl-5">
              <p className="text-[11px] text-white/80">Expiry Date</p>
              <p className="text-[14px] font-bold mt-0.5">27 Jan 2027</p>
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
          return (
            <StatCard
              key={item.id}
              icon={<IconComponent size={32} strokeWidth={1.7} />}
              label={item.label}
              value={formatCurrency(item.value)}
              tone={item.tone}
            />
          );
        })}
      </motion.div>

      {/* Row 3: Business Activity */}
      <Card>
        <div className="flex items-center gap-2 mb-3.5">
          <BarChart3 size={18} className="text-primary" />
          <h3 className="text-[16px] font-bold text-heading">Business Activity</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-line">
          {BUSINESS_ACTIVITY.map((item) => (
            <div key={item.id} className="py-2 px-4 text-center">
              <p className="text-[12.5px] text-muted">{item.label}</p>
              <p className="text-[22px] font-bold text-heading mt-1">{item.value}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Row 4: Referral Details + Bank & UPI Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <Users size={18} className="text-primary" />
            <h3 className="text-[16px] font-bold text-heading">Referral Details</h3>
          </div>
          <div className="space-y-2.5">
            {REFERRAL_DETAILS.map((row) => (
              <div key={row.label} className="flex items-center justify-between text-[13px]">
                <span className="text-muted">{row.label}</span>
                <span className="font-bold text-heading">{row.value}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-3">
            <Landmark size={18} className="text-primary" />
            <h3 className="text-[16px] font-bold text-heading">Bank &amp; UPI Details</h3>
          </div>
          <div className="space-y-2.5">
            {BANK_UPI_DETAILS.map((row) => (
              <div key={row.label} className="flex items-center justify-between text-[13px]">
                <span className="text-muted">{row.label}</span>
                <span className="font-bold text-heading">{row.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Block / Unblock Confirmation Modal */}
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
        <p className="text-[13px] text-muted">
          Are you sure you want to {isBlocked ? "unblock" : "block"}{" "}
          <span className="font-semibold text-heading">{user.name}</span> ({user.id})?
        </p>
      </Modal>
    </PageTransition>
  );
}
