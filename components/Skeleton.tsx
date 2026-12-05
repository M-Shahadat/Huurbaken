/** Shown instantly while a page that isn't loaded yet is on its way. */
export function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading" className="min-h-svh">
      <div className="wrap pt-3 sm:pt-4">
        <div className="flex h-16 items-center justify-between rounded-[1.25rem] border border-quay/80 px-5 lg:h-[4.5rem]">
          <div className="skel h-6 w-36" />
          <div className="hidden gap-6 lg:flex">
            <div className="skel h-4 w-14" />
            <div className="skel h-4 w-24" />
            <div className="skel h-4 w-24" />
            <div className="skel h-4 w-20" />
          </div>
          <div className="skel h-11 w-36 rounded-full" />
        </div>
      </div>
      <div className="wrap pt-20 lg:pt-28">
        <div className="skel h-3 w-32" />
        <div className="skel mt-8 h-[clamp(2.5rem,6vw,5rem)] w-[min(100%,52rem)]" />
        <div className="skel mt-4 h-[clamp(2.5rem,6vw,5rem)] w-[min(80%,38rem)]" />
        <div className="mt-10 grid gap-3">
          <div className="skel h-4 w-[min(100%,34rem)]" />
          <div className="skel h-4 w-[min(90%,30rem)]" />
          <div className="skel h-4 w-[min(70%,24rem)]" />
        </div>
        <div className="mt-10 flex gap-3">
          <div className="skel h-13 w-44 rounded-full" />
          <div className="skel h-13 w-40 rounded-full" />
        </div>
      </div>
    </div>
  );
}
