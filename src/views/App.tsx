import { useLiturgyReader } from "../viewmodel/useLiturgyReader";
import { ServiceView } from "./ServiceView";
import { Toolbar } from "./Toolbar";

export function App() {
  const {
    vm,
    dialect,
    showGreek,
    showPhonetic,
    showChant,
    showPriest,
    showCommentary,
    service,
    blocks,
    sections,
  } = useLiturgyReader();
  return (
    <>
      <Toolbar
        dialect={dialect}
        showGreek={showGreek}
        showPhonetic={showPhonetic}
        showChant={showChant}
        showPriest={showPriest}
        showCommentary={showCommentary}
        dateIso={service.date ?? ""}
        onDialect={vm.setDialect.bind(vm)}
        onDate={vm.setDate.bind(vm)}
        onToggleGreek={() => vm.toggleGreek()}
        onTogglePhonetic={() => vm.togglePhonetic()}
        onToggleChant={() => vm.toggleChant()}
        onTogglePriest={() => vm.togglePriest()}
        onToggleCommentary={() => vm.toggleCommentary()}
        onPrint={() => vm.print()}
      />
      <ServiceView
        service={service}
        blocks={blocks}
        sections={sections}
        showGreek={showGreek}
        showPhonetic={showPhonetic}
        showChant={showChant}
        showPriest={showPriest}
        showCommentary={showCommentary}
      />
    </>
  );
}
