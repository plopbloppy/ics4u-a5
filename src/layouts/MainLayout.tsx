import { Outlet } from "react-router-dom";
import { Footer, Header } from "@/components";

export const MainLayout = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="flex-1 p-4">
        <Outlet />
      </main>
      <main className="flex-1 p-4">
        <Footer />
      </main>
    </div>
  );
};
