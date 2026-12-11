import { site } from "@/lib/site";
import { Icon } from "./icons";

export function MobileBar({
  order,
  call,
}: {
  order: string;
  call: string;
}) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 backdrop-blur-xl md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex items-center gap-2 px-4 py-3">
        <a
          href={site.shopUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary flex-1 !min-h-[2.75rem] !py-2.5 text-sm"
        >
          <Icon name="upload" size={17} />
          {order}
        </a>
        <a
          href={site.phoneHref}
          className="btn btn-outline !min-h-[2.75rem] !py-2.5 text-sm"
        >
          <Icon name="phone" size={16} />
          {call}
        </a>
      </div>
    </div>
  );
}
