import { useLiturgyReader } from "../viewmodel/useLiturgyReader";
import { ServiceView } from "./ServiceView";
import { Toolbar } from "./Toolbar";

export function App() {
  const { vm, dialect, showGreek, showPhonetic, showChant, service, blocks } =
    useLiturgyReader();
  return (
    <>
      <Toolbar
        dialect={dialect}
        showGreek={showGreek}
        showPhonetic={showPhonetic}
        showChant={showChant}
        dateIso={service.date ?? ""}
        onDialect={vm.setDialect.bind(vm)}
        onToggleGreek={() => vm.toggleGreek()}
        onTogglePhonetic={() => vm.togglePhonetic()}
        onToggleChant={() => vm.toggleChant()}
        onPrint={() => vm.print()}
      />
      <ServiceView
        service={service}
        blocks={blocks}
        showGreek={showGreek}
        showPhonetic={showPhonetic}
        showChant={showChant}
      />
    </>
  );
}
