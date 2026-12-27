import { TransfersExplorer } from "@/components/TransfersExplorer";
import { INITIAL_TRANSFERS } from "@/data/transfers";

export default function TransfersPage() {
  return <TransfersExplorer initialTransfers={INITIAL_TRANSFERS} />;
}
