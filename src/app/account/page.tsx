import { AccountContent } from "@/components/pages/AccountContent";
import { getCustomerSession } from "@/lib/customer-auth";

export default async function AccountPage() {
  const customer = await getCustomerSession();
  return <AccountContent loggedIn={Boolean(customer?.id)} />;
}
