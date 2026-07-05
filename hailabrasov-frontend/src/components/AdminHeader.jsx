import { Link } from "react-router-dom";
import { ArrowLeft, Clock } from "lucide-react";

const AdminHeader = ({ pendingCount }) => {
  return (
    <header className="bg-white border-b border-[#9A4612]/10 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="p-2 hover:bg-[#FFFBF4] rounded-xl transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-5 h-5 text-[#9A4612]" />
            </Link>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-[#8B4513]">
                Admin Dashboard
              </h1>
              <p className="text-xs sm:text-sm font-medium text-[#1A0F08]/60">
                Moderare Evenimente
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 px-5 py-2.5 bg-[#9A4612]/10 border border-[#9A4612]/20 rounded-full shrink-0 w-full sm:w-auto">
            <Clock className="w-4 h-4 text-[#9A4612]" />
            <span className="text-sm font-bold text-[#9A4612]">
              {pendingCount} în așteptare
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
