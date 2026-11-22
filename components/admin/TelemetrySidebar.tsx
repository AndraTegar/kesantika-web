"use client";

import { memo, MutableRefObject } from "react";
import { Activity, Clock, Database, ShieldCheck, Server } from "lucide-react";
import { SiteData } from "@/lib/site-data";
import IdleCountdown from "./IdleCountdown";

interface TelemetrySidebarProps {
  sessionId: string;
  lastActivityRef: MutableRefObject<number>;
  divisi: SiteData["fungsionaris"]["divisi"];
  totalStaffCount: number;
  onSelectDept: (deptIdx: number) => void;
}

export default memo(function TelemetrySidebar({
  sessionId,
  lastActivityRef,
  divisi,
  totalStaffCount,
  onSelectDept,
}: TelemetrySidebarProps) {
  return (
    <div className="lg:col-span-4 space-y-6">
      <div className="bg-white rounded-lg border border-[#dfe3e8] shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-[#dfe3e8] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-[#BA9A58]" />
            <h3 className="text-sm font-bold text-[#212b36]">Jumlah Anggota</h3>
          </div>
          <span className="text-[11px] font-semibold text-[#BA9A58] bg-[#e0dcfe] px-2 py-0.5 rounded">
            {totalStaffCount} Orang
          </span>
        </div>

        <div className="divide-y divide-[#dfe3e8]">
          {divisi.map((dept, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectDept(idx)}
              className="w-full px-6 py-3 flex items-center justify-between hover:bg-[#f8fafc] transition-colors text-left cursor-pointer"
            >
              <div>
                <p className="text-xs font-bold text-[#212b36]">{dept.nama}</p>
                <p className="text-[11px] text-[#637381] truncate max-w-[180px]">
                  Kadep: {dept.kadep.nama}
                </p>
              </div>
              <span className="text-xs font-semibold text-[#637381] bg-[#f1f5f9] px-2.5 py-1 rounded-md">
                {dept.staf.length + 2} Orang
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
});
