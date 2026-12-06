import { Header } from "./components/Header";
import { Stage } from "./components/Stage";
import { UpgradePanel } from "./components/UpgradePanel";
import { useClicker } from "./hooks/useClicker";
import "./App.css";

function App() {
  const { totalClicks, balance, tap } = useClicker();

  return (
    <main className="game">
      <Header totalClicks={totalClicks} />
      <Stage onTap={tap} />
      <UpgradePanel balance={balance} />
    </main>
  );
}

export default App;
