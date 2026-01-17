export { default } from "next-auth/middleware";

export const config = {
  matcher: ["/superadmin/:path*", "/admin/:path*"],
};
