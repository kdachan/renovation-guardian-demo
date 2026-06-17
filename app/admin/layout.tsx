import { AdminAuthShell } from "@/components/admin-auth-shell";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AdminAuthShell>{children}</AdminAuthShell>;
}
