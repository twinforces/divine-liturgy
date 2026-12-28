import { useMemo, useSyncExternalStore } from "react";
import { LiturgyReaderViewModel } from "./LiturgyReaderViewModel";

const browserStorage =
  typeof window !== "undefined" ? window.localStorage : null;

export function useLiturgyReader(from?: Date) {
  const vm = useMemo(
    () => new LiturgyReaderViewModel(from ?? new Date(), browserStorage),
    [from],
  );
  const snap = useSyncExternalStore(vm.subscribe, vm.getSnapshot, vm.getSnapshot);
  return { vm, ...snap };
}
