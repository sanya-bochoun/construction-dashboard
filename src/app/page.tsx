import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Users, Clock, AlertTriangle, FileText, Loader, FolderOpen } from "lucide-react";

export default function DashboardMockup() {
  return (
    <div className="flex h-screen bg-[#F3F4F6] font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1E3A8A] text-white flex flex-col p-4">
        <div className="text-2xl font-bold mb-8">CDR</div>
        <nav className="flex flex-col gap-4">
          <a href="#" className="flex items-center gap-2 hover:text-[#F59E0B]">
            <LayoutDashboard size={18}/> Dashboard
          </a>
          <a href="#" className="flex items-center gap-2 hover:text-[#F59E0B]">
            <FolderOpen size={18}/> Projects
          </a>
          <a href="#" className="flex items-center gap-2 hover:text-[#F59E0B]">
            <Users size={18}/> Team Members
          </a>
          <a href="#" className="flex items-center gap-2 hover:text-[#F59E0B]">
            <FileText size={18}/> Reports
          </a>
          <a href="#" className="flex items-center gap-2 hover:text-[#F59E0B]">
            <Loader size={18}/> Settings
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-[#1E3A8A]">Project Dashboard</h1>
          <Button className="bg-[#F59E0B] hover:bg-[#d98207] text-white px-4 py-2 rounded-2xl shadow">
            + New Report
          </Button>
        </header>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <Card className="rounded-2xl shadow bg-white">
            <CardContent className="flex flex-col items-center justify-center p-6">
              <Users className="text-[#1E3A8A] mb-2" size={28}/>
              <p className="text-3xl font-mono font-bold">24</p>
              <span className="text-sm text-gray-500">Workers</span>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow bg-white">
            <CardContent className="flex flex-col items-center justify-center p-6">
              <Clock className="text-[#1E3A8A] mb-2" size={28}/>
              <p className="text-3xl font-mono font-bold">152</p>
              <span className="text-sm text-gray-500">Hours</span>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow bg-white">
            <CardContent className="flex flex-col items-center justify-center p-6">
              <AlertTriangle className="text-[#F59E0B] mb-2" size={28}/>
              <p className="text-3xl font-mono font-bold">3</p>
              <span className="text-sm text-gray-500">Incidents</span>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow bg-white">
            <CardContent className="flex flex-col items-center justify-center p-6">
              <Loader className="text-[#1E3A8A] mb-2" size={28}/>
              <p className="text-3xl font-mono font-bold">1</p>
              <span className="text-sm text-gray-500">Delays</span>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow bg-white">
            <CardContent className="flex flex-col items-center justify-center p-6">
              <FileText className="text-[#1E3A8A] mb-2" size={28}/>
              <p className="text-3xl font-mono font-bold">5</p>
              <span className="text-sm text-gray-500">Reports</span>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
