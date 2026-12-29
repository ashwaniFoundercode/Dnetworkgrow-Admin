// Withdrawal Management page using react-hook-form for Manual Payment UTR
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { motion } from "motion/react";
import { CheckCircle2, Clock, Copy, Wallet, XCircle } from "lucide-react";
import { showSuccessToast } from "../../component/reusableComponent/toastMessage/toast";
import PageTransition from "../../component/reusableComponent/pageTransition";
import { statGridVariants } from "../../component/reusableComponent/pageTransition/motionVariants";
import PageHeader from "../../component/reusableComponent/PageHeader";
import StatCard from "../../component/reusableComponent/StatCard";
import Card from "../../component/reusableComponent/card";
import FilterBar from "../../component/reusableComponent/FilterBar";
import SearchBox from "../../component/reusableComponent/searchBox";
import Select from "../../component/reusableComponent/select";
import Calender from "../../component/reusableComponent/calender/calender";
import Table from "../../component/reusableComponent/table";
import UserCell from "../../component/reusableComponent/userCell";
import Badge from "../../component/reusableComponent/badge";
import Button from "../../component/reusableComponent/Button";
import Pagination from "../../component/reusableComponent/Pagination";
import Modal from "../../component/reusableComponent/Modal";
import Avatar from "../../component/reusableComponent/avatar";
import Input from "../../component/reusableComponent/input";
import Textarea from "../../component/reusableComponent/textarea";
import { formatCurrency } from "../../component/reusableComponent/format";
import { buildRules } from "../../Validator/formValidator";
import {
  INITIAL_WITHDRAWALS,
  WITHDRAWAL_METHOD_OPTIONS,
  WITHDRAWAL_STATS,
  WITHDRAWAL_STATUS_OPTIONS,
} from "../../data/withdrawalManagement/withdrawalManagementData";

const ICON_MAP = { Wallet, Clock, CheckCircle2, XCircle };

export default function WithdrawalManagement() {
  const [withdrawals, setWithdrawals] = useState(INITIAL_WITHDRAWALS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [methodFilter, setMethodFilter] = useState("");
  const [reqDate, setReqDate] = useState(null);
  const [rowsPerPage, setRowsPerPage] = useState(8);
  const [currentPage, setCurrentPage] = useState(1);
  const [selected, setSelected] = useState(null);

  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: { utr: "", remarks: "" } });

  const utrValue = watch("utr");

  const filtered = withdrawals.filter((row) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      row.id.toLowerCase().includes(q) ||
      row.user.name.toLowerCase().includes(q) ||
      row.user.id.toLowerCase().includes(q) ||
      row.user.mobile.toLowerCase().includes(q);
    const matchesStatus = !statusFilter || row.status === statusFilter;
    const matchesMethod = !methodFilter || row.method === methodFilter;
    return matchesSearch && matchesStatus && matchesMethod;
  });

  function handleReset() {
    setSearch("");
    setStatusFilter("");
    setMethodFilter("");
    setReqDate(null);
    setCurrentPage(1);
  }

  function openDetails(row) {
    setSelected(row);
    reset({ utr: "", remarks: "" });
  }

  function onMarkPaid() {
    if (!selected) return;
    setWithdrawals((prev) =>
      prev.map((w) => (w.id === selected.id ? { ...w, status: "Successful" } : w))
    );
    setSelected(null);
    showSuccessToast("Withdrawal marked as paid");
  }

  const columns = [
    { key: "sno", label: "S.No.", render: (_, i) => String(i + 1).padStart(2, "0") },
    { key: "id", label: "Request ID" },
    {
      key: "user",
      label: "User Details",
      render: (row) => (
        <UserCell avatar={row.user.avatar} name={row.user.name} subtext={row.user.id} />
      ),
    },
    { key: "mobile", label: "Mobile", render: (row) => row.user.mobile },
    { key: "amount", label: "Requested Amount", render: (row) => formatCurrency(row.amount) },
    { key: "charges", label: "Charges", render: (row) => formatCurrency(row.charges) },
    { key: "payable", label: "Payable Amount", render: (row) => formatCurrency(row.payable) },
    { key: "method", label: "Method" },
    {
      key: "dateTime",
      label: "Date & Time",
      render: (row) => (
        <div className="leading-tight">
          <p className="text-[12.5px] text-heading">{row.date}</p>
          <p className="text-[11px] text-muted">{row.time}</p>
        </div>
      ),
    },
    { key: "status", label: "Status", align: "center", render: (row) => <Badge status={row.status} /> },
    {
      key: "action",
      label: "Action",
      align: "center",
      render: (row) => (
        <Button size="sm" onClick={() => openDetails(row)}>
          View Details
        </Button>
      ),
    },
  ];

  return (
    <PageTransition className="space-y-3.5">
      <PageHeader title="Withdrawal Management" />

      <motion.div
        variants={statGridVariants}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {WITHDRAWAL_STATS.map((item) => {
          const IconComponent = ICON_MAP[item.icon] || Wallet;
          return (
            <StatCard
              key={item.id}
              icon={<IconComponent size={34} strokeWidth={1.7} />}
              label={item.label}
              value={formatCurrency(item.value)}
              tone={item.tone}
            />
          );
        })}
      </motion.div>

      <Card title="Withdrawal Requests">
        <FilterBar onReset={handleReset}>
          <SearchBox
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, mobile, member or request ID"
            className="w-full sm:w-[290px]"
          />
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={WITHDRAWAL_STATUS_OPTIONS}
            placeholder="Status"
            className="w-full sm:w-[135px]"
          />
          <Select
            value={methodFilter}
            onChange={(e) => setMethodFilter(e.target.value)}
            options={WITHDRAWAL_METHOD_OPTIONS}
            placeholder="Payment Method"
            className="w-full sm:w-[165px]"
          />
          <Calender mode="single" value={reqDate} onChange={setReqDate} placeholder="Request Date" />
        </FilterBar>

        <Table columns={columns} rows={filtered} />

        <Pagination
          currentPage={currentPage}
          totalPages={5}
          onPageChange={setCurrentPage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={setRowsPerPage}
        />
      </Card>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title="Withdrawal Details"
        width={510}
        footer={
          selected?.status === "Approved" ? (
            <>
              <Button variant="outline" onClick={() => setSelected(null)}>Cancel</Button>
              <Button disabled={!utrValue?.trim()} onClick={handleSubmit(onMarkPaid)}>
                Mark as Paid
              </Button>
            </>
          ) : (
            <Button variant="outline" onClick={() => setSelected(null)}>Close</Button>
          )
        }
      >
        {selected ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <span className="text-[13px] font-medium text-muted">
                Request ID: <strong className="text-heading">{selected.id}</strong>
              </span>
              <Badge status={selected.status} />
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Avatar src={selected.user.avatar} name={selected.user.name} size="lg" />
                <div>
                  <p className="text-[15px] font-bold text-heading">{selected.user.name}</p>
                  <p className="text-[12px] text-muted">{selected.user.id}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-muted">Requested on</p>
                <p className="text-[12.5px] font-semibold text-heading">{selected.fullDate}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 rounded-lg bg-primary-light/50 p-3.5 text-center">
              <div>
                <p className="text-[11.5px] text-muted">Requested Amount</p>
                <p className="text-[18px] font-bold text-primary mt-0.5">{formatCurrency(selected.amount)}</p>
              </div>
              <div>
                <p className="text-[11.5px] text-muted">Charges</p>
                <p className="text-[18px] font-bold text-primary mt-0.5">{formatCurrency(selected.charges)}</p>
              </div>
              <div>
                <p className="text-[11.5px] text-muted">Payable Amount</p>
                <p className="text-[18px] font-bold text-primary mt-0.5">{formatCurrency(selected.payable)}</p>
              </div>
            </div>

            {selected.method === "UPI" ? (
              <div>
                <h4 className="text-[15px] font-bold text-heading mb-2">UPI Details</h4>
                <div className="space-y-1.5 text-[13px]">
                  <div className="flex justify-between">
                    <span className="text-muted">Account Holder</span>
                    <span className="font-semibold text-heading">{selected.user.name}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted">UPI ID</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-heading">
                      {selected.upiId}
                      <button
                        type="button"
                        onClick={() => navigator.clipboard?.writeText(selected.upiId)}
                        className="text-primary hover:opacity-80 cursor-pointer"
                        aria-label="Copy UPI ID"
                      >
                        <Copy size={14} />
                      </button>
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <h4 className="text-[15px] font-bold text-heading mb-2">Bank Details</h4>
                <div className="space-y-1.5 text-[13px]">
                  <div className="flex justify-between">
                    <span className="text-muted">Account Holder</span>
                    <span className="font-semibold text-heading">{selected.user.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Bank Name</span>
                    <span className="font-semibold text-heading">{selected.bankName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Account Number</span>
                    <span className="font-semibold text-heading">{selected.accountNo}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">IFSC Code</span>
                    <span className="font-semibold text-heading">{selected.ifsc}</span>
                  </div>
                </div>
              </div>
            )}

            {selected.status === "Approved" ? (
              <form onSubmit={handleSubmit(onMarkPaid)} className="pt-2 border-t border-line space-y-3">
                <div>
                  <h4 className="text-[15px] font-bold text-heading">Manual Payment</h4>
                  <p className="text-[12px] text-muted mt-0.5">
                    Complete the UPI transfer outside this panel, then enter the UTR.
                  </p>
                </div>
                <Controller
                  name="utr"
                  control={control}
                  rules={buildRules({ label: "UTR Number", required: true })}
                  render={({ field }) => (
                    <Input
                      label="UTR Number"
                      required
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Enter UTR number"
                      error={errors.utr?.message}
                    />
                  )}
                />
                <Controller
                  name="remarks"
                  control={control}
                  render={({ field }) => (
                    <Textarea
                      label="Remarks (Optional)"
                      rows={2}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Enter remarks"
                    />
                  )}
                />
              </form>
            ) : null}
          </div>
        ) : null}
      </Modal>
    </PageTransition>
  );
}
