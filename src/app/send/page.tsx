import { SendRemittanceForm } from "@/components/SendRemittanceForm";
import { USD_TO_ETB_RATE } from "@/data/transfers";

export default function SendPage() {
  return <SendRemittanceForm rate={USD_TO_ETB_RATE} />;
}
